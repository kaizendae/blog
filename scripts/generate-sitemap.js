const fs = require('fs');
const globby = require('globby');
const matter = require('gray-matter');
const prettier = require('prettier');
const siteMetadata = require('../data/siteMetadata');

(async () => {
  const { slug } = await import('github-slugger');
  const prettierConfig = await prettier.resolveConfig('./.prettierrc');
  const pages = await globby([
    'pages/*.js',
    'pages/*.tsx',
    'data/blog/**/*.mdx',
    'data/blog/**/*.md',
    '!pages/_*.js',
    '!pages/_*.tsx',
    '!pages/api',
  ]);

  const routes = [];
  const activeTags = new Set();

  for (const page of pages) {
    if (page.includes('pages/404.') || page.includes('pages/blog/[...slug].')) {
      continue;
    }

    if (page.endsWith('.md') || page.endsWith('.mdx')) {
      if (!fs.existsSync(page)) continue;
      const source = fs.readFileSync(page, 'utf8');
      const fm = matter(source);
      if (fm.data.draft !== false) continue;

      if (Array.isArray(fm.data.tags)) {
        for (const tag of fm.data.tags) {
          activeTags.add(slug(tag));
        }
      }

      if (fm.data.canonicalUrl) continue;
    }

    const path = page
      .replace(/^pages\//, '/')
      .replace(/^data\/blog/, '/blog')
      .replace(/\.(js|tsx|mdx|md)$/, '');
    routes.push(path === '/index' ? '' : path);
  }

  for (const tag of Array.from(activeTags).sort()) {
    routes.push(`/tags/${tag}`);
  }

  const sitemap = `
        <?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            ${routes
              .map(
                route => `
                        <url>
                            <loc>${siteMetadata.siteUrl}${route}</loc>
                        </url>
                    `,
              )
              .join('')}
        </urlset>
    `;

  const formatted = await prettier.format(sitemap, {
    ...prettierConfig,
    parser: 'html',
  });

  // eslint-disable-next-line no-sync
  fs.writeFileSync('public/sitemap.xml', formatted);
})();
