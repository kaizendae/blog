import type { NextApiRequest, NextApiResponse } from 'next';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ error: string }>,
) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawEmail =
    req.body && typeof req.body === 'object' ? req.body.email : undefined;
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'A valid email is required.' });
  }

  const FORM_ID = process.env.CONVERTKIT_FORM_ID;
  const API_KEY = process.env.CONVERTKIT_API_KEY;
  const API_URL = process.env.CONVERTKIT_API_URL;

  if (!FORM_ID || !API_KEY || !API_URL) {
    console.error('ConvertKit environment variables are not configured.');
    return res
      .status(503)
      .json({ error: 'Newsletter signup is currently unavailable.' });
  }

  try {
    const baseUrl = API_URL.endsWith('/') ? API_URL : `${API_URL}/`;
    const endpoint = new URL(
      `forms/${encodeURIComponent(FORM_ID)}/subscribe`,
      baseUrl,
    ).href;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, api_key: API_KEY }),
    });

    if (!response.ok) {
      return res.status(400).json({
        error: 'There was an error subscribing to the list.',
      });
    }

    return res.status(201).json({ error: '' });
  } catch (error) {
    console.error('Failed to subscribe to ConvertKit:', error);
    return res
      .status(500)
      .json({ error: 'Unable to process subscription right now.' });
  }
}
