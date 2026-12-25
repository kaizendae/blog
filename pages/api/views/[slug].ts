import crypto from 'crypto';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import movedPosts from '@/data/movedPosts';
import type { NextApiRequest, NextApiResponse } from 'next';

const SLUG_PATTERN = /^[a-zA-Z0-9_-]{1,120}$/;
const DEDUP_TTL_SECONDS = 60 * 60 * 24;
const BLOG_DIR = path.join(process.cwd(), 'data', 'blog');

let cachedSlugs: Set<string> | null = null;

function getPublishedSlugs(): Set<string> {
  if (cachedSlugs && process.env.NODE_ENV === 'production') {
    return cachedSlugs;
  }

  const slugs = new Set<string>();
  for (const entry of fs.readdirSync(BLOG_DIR)) {
    if (!entry.endsWith('.mdx') && !entry.endsWith('.md')) continue;
    const source = fs.readFileSync(path.join(BLOG_DIR, entry), 'utf8');
    const { data } = matter(source);
    if (data.draft === false) {
      slugs.add(entry.replace(/\.(mdx|md)$/, ''));
    }
  }

  cachedSlugs = slugs;
  return slugs;
}

type UpstashResponse<T = unknown> = {
  result?: T;
  error?: string;
};

async function upstashCommand<T = unknown>(
  url: string,
  token: string,
  command: (string | number)[],
): Promise<T | null> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) {
    throw new Error(`Upstash request failed with status ${response.status}`);
  }

  const data = (await response.json()) as UpstashResponse<T>;
  if (data.error) {
    throw new Error(data.error);
  }

  return data.result ?? null;
}

/** A moved article keeps the count from its old address. */
function countedSlug(slug: string): string {
  const moved = Object.entries(movedPosts).find(([, to]) => to === slug);
  return moved ? moved[0] : slug;
}

function getVisitorHash(req: NextApiRequest, salt: string): string {
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : forwarded?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
  return crypto
    .createHmac('sha256', salt)
    .update(rawIp)
    .digest('hex')
    .slice(0, 16);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ views: number | null } | { error: string }>,
) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawSlug = Array.isArray(req.query.slug)
    ? req.query.slug[0]
    : req.query.slug;

  if (!rawSlug || !SLUG_PATTERN.test(rawSlug)) {
    return res.status(400).json({ error: 'Invalid slug' });
  }

  if (!getPublishedSlugs().has(rawSlug)) {
    return res.status(404).json({ error: 'Not found' });
  }

  const slug = countedSlug(rawSlug);
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return res.status(200).json({ views: null });
  }

  const viewsKey = `views:${slug}`;
  const hashSalt = process.env.VIEW_COUNTER_SALT || token;

  try {
    if (req.method === 'GET') {
      const current = await upstashCommand<string | number>(url, token, [
        'GET',
        viewsKey,
      ]);
      res.setHeader(
        'Cache-Control',
        'public, s-maxage=30, stale-while-revalidate=60',
      );
      return res.status(200).json({ views: Number(current) || 0 });
    }

    const dedupKey = `dedup:${getVisitorHash(req, hashSalt)}:${slug}`;
    const isNewView = await upstashCommand<string>(url, token, [
      'SET',
      dedupKey,
      '1',
      'NX',
      'EX',
      DEDUP_TTL_SECONDS,
    ]);

    const count = isNewView
      ? await upstashCommand<number>(url, token, ['INCR', viewsKey])
      : await upstashCommand<string | number>(url, token, ['GET', viewsKey]);

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ views: Number(count) || 0 });
  } catch (error) {
    console.error('Failed to update view count:', error);
    return res.status(500).json({ error: 'Failed to load view count' });
  }
}
