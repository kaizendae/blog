// Draws the preview cards that social media shows for shared links:
// one for the site and one for each published article.
// Run `npm run social-cards` after you add an article or change its title.
// It needs Google Chrome. Set CHROME if it is not in the usual macOS place.
const { execFile } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { promisify } = require('util');
const matter = require('gray-matter');

const run = promisify(execFile);
const root = path.join(__dirname, '..');
const output = path.join(root, 'public/static/social');
const chrome =
  process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// The letters and the sun come from the wordmark, so they always match it.
const source = fs.readFileSync(
  path.join(root, 'components/KaizenWordmark.tsx'),
  'utf8',
);
const letters = source
  .match(/const NAME = \[([\s\S]*?)\];/)[1]
  .match(/'M[^']+'/g)
  .map(letter => `<path d="${letter.slice(1, -1)}"/>`)
  .join('');
const [dotX, dotY] = source
  .match(/const DOT = \[([^\]]*)\]/)[1]
  .split(',')
  .map(Number);

const sun = (x, y, size, count) => {
  const rays = Array.from({ length: count }, (_, i) => {
    const angle =
      count === 5 ? -2.75 + i * 0.6 : -2.75 + (i / count) * Math.PI * 2;
    const point = reach =>
      `${x + Math.cos(angle) * size * reach} ${
        y + Math.sin(angle) * size * reach
      }`;
    return `M${point(1.75)}L${point(2.5)}`;
  }).join('');
  return `<circle cx="${x}" cy="${y}" r="${size}" fill="#c07a12"/>
    <path d="${rays}" stroke="#c07a12" stroke-width="${
      size * 0.45
    }" stroke-linecap="round"/>`;
};
const wordmark = `<svg class="wordmark" viewBox="0 0 126 27" fill="#5e6420">${letters}${sun(
  dotX,
  dotY,
  2.1,
  5,
)}</svg>`;
const FIRM =
  'M242.5 119.6C238.4 122.7 226.1 132.2 217.8 138.3C209.4 144.3 200.8 150.2 192.6 155.9C184.3 161.7 176.1 167.4 168.3 172.8C160.4 178.2 152.9 183.7 145.5 188.4C138.1 193.1 130.8 197.5 123.7 200.9C116.6 204.3 109.6 207.0 103.0 208.9C96.3 210.8 90.0 211.8 84.0 212.4C78.1 213.0 72.6 213.0 67.2 212.5C61.9 212.0 56.8 211.1 52.1 209.1C47.3 207.2 42.7 204.4 38.9 200.8C35.1 197.3 32.0 192.6 29.4 187.7C26.8 182.9 25.0 177.3 23.3 171.6C21.7 166.0 20.4 160.0 19.3 154.0C18.2 147.9 17.2 141.6 16.8 135.3C16.5 129.0 16.4 122.4 17.1 116.2C17.7 109.9 19.1 103.7 20.7 97.9C22.3 92.1 24.6 86.6 26.8 81.4C29.1 76.2 31.4 71.4 34.2 66.9C37.0 62.4 39.9 58.0 43.6 54.4C47.3 50.8 51.7 47.5 56.5 45.5C61.3 43.5 67.0 42.5 72.7 42.3C78.3 42.1 84.4 43.1 90.7 44.4C96.9 45.8 103.5 47.8 110.3 50.4C117.1 53.0 124.4 56.0 131.7 59.8C139.0 63.7 146.6 68.2 154.1 73.3C161.7 78.4 169.2 84.4 176.8 90.4C184.5 96.5 192.1 103.2 200.0 109.5C207.9 115.9 216.1 122.4 224.3 128.6C232.6 134.8 241.1 140.8 249.4 146.7C257.6 152.7 265.9 158.5 273.7 164.2C281.6 169.8 289.1 175.6 296.5 180.8C303.9 185.9 310.9 191.0 317.9 195.1C325.0 199.2 331.9 202.8 338.5 205.5C345.2 208.2 351.7 210.0 357.8 211.3C363.9 212.7 369.6 213.4 375.2 213.5C380.9 213.7 386.3 213.6 391.5 212.4C396.7 211.2 402.0 209.3 406.5 206.3C411.0 203.4 415.1 199.2 418.4 194.7C421.8 190.1 424.2 184.6 426.4 179.0C428.6 173.4 430.2 167.4 431.6 161.2C433.0 155.1 434.2 148.7 434.9 142.2C435.6 135.8 436.1 129.0 435.7 122.5C435.4 116.0 434.3 109.4 432.8 103.2C431.3 97.1 429.0 91.1 426.7 85.6C424.4 80.1 421.7 75.0 418.8 70.2C415.9 65.4 412.9 60.8 409.2 57.0C405.6 53.2 401.5 49.5 396.8 47.1C392.1 44.8 386.6 43.3 381.2 42.8C375.7 42.3 369.8 43.1 363.8 44.2C357.8 45.4 351.7 47.5 345.3 49.9C338.8 52.3 332.1 55.2 325.1 58.7C318.1 62.3 310.8 66.4 303.5 71.2C296.2 76.0 288.8 81.6 281.4 87.5C273.9 93.3 266.5 99.9 258.7 106.3C251.0 112.6 243.0 119.3 234.9 125.5C226.8 131.8 214.0 140.8 209.9 143.9';
const LOOSE =
  'M224.3 129.4C220.3 132.5 208.0 141.4 200.3 147.7C192.7 154.1 185.7 161.2 178.6 167.6C171.4 174.0 164.6 180.7 157.3 186.0C150.1 191.4 142.6 196.0 135.2 199.7C127.9 203.3 120.2 205.7 113.2 207.8C106.2 209.9 99.4 211.1 93.1 212.2C86.9 213.3 81.0 214.2 75.5 214.1C70.0 214.0 64.5 213.4 59.9 211.6C55.3 209.7 51.2 206.5 47.9 203.0C44.7 199.5 42.7 194.9 40.4 190.6C38.2 186.4 36.6 182.0 34.4 177.5C32.2 173.0 29.5 168.5 27.1 163.5C24.7 158.4 21.8 153.0 20.2 147.2C18.5 141.5 17.3 135.1 17.1 129.0C16.8 122.9 17.6 116.5 18.5 110.5C19.3 104.5 20.7 98.7 21.9 92.9C23.2 87.2 24.3 81.5 26.1 76.2C28.0 70.9 30.0 65.4 33.1 61.1C36.2 56.8 40.5 53.0 45.0 50.6C49.5 48.2 54.9 47.3 59.9 46.6C65.0 45.9 70.0 46.3 75.5 46.4C81.0 46.5 86.5 46.6 92.8 47.3C99.1 47.9 106.1 48.5 113.1 50.5C120.1 52.4 127.6 55.2 135.0 58.8C142.3 62.5 149.5 67.5 157.0 72.4C164.5 77.4 172.0 83.2 179.9 88.6C187.8 94.1 196.2 99.5 204.5 105.1C212.7 110.7 221.5 116.1 229.6 122.1C237.7 128.1 245.5 134.5 252.9 141.1C260.2 147.8 266.9 155.2 273.6 162.0C280.4 168.7 286.8 175.9 293.6 181.7C300.4 187.5 307.4 192.7 314.3 196.8C321.3 201.0 328.5 204.1 335.2 206.8C341.9 209.6 348.4 211.6 354.6 213.4C360.8 215.2 366.7 216.9 372.5 217.5C378.3 218.1 384.3 218.2 389.6 216.8C394.9 215.3 400.0 212.4 404.0 208.9C408.1 205.5 411.0 200.7 414.0 196.2C417.0 191.7 419.3 186.8 422.0 181.9C424.7 176.9 427.8 171.9 430.4 166.4C433.0 160.9 436.0 154.9 437.7 148.6C439.3 142.4 440.3 135.5 440.3 129.0C440.4 122.5 439.1 115.7 437.9 109.3C436.6 103.0 434.7 96.8 432.8 90.9C430.9 85.0 429.1 79.1 426.5 73.8C424.0 68.4 421.2 63.0 417.3 59.0C413.5 55.0 408.5 51.6 403.6 49.7C398.6 47.9 392.9 47.7 387.7 47.7C382.5 47.7 377.7 49.0 372.5 49.8C367.3 50.6 362.2 51.3 356.4 52.5C350.6 53.7 344.2 54.8 337.7 57.1C331.1 59.4 324.1 62.4 317.2 66.3C310.3 70.1 303.4 75.3 296.2 80.3C289.1 85.4 281.8 91.2 274.1 96.6C266.3 102.0 258.0 107.4 249.7 112.9C241.4 118.3 228.6 126.6 224.3 129.4';
const loop = `<svg class="loop" viewBox="0 0 448 240" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="${LOOSE}" stroke="#5e6420" stroke-width="2.5" opacity=".5"/>
  <path d="${FIRM}" stroke="#5e6420" stroke-width="9"/>
  ${sun(372.5, 44, 15, 8)}
</svg>`;

const font = (family, file, weight) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url('${
    pathToFileURL(path.join(root, 'public/static/fonts/paperback', file)).href
  }')}`;
const styles = `
  ${font('Literata', 'literata-latin-opsz-normal.woff2', '200 900')}
  ${font('Plex', 'ibm-plex-sans-arabic-arabic-600-normal.woff2', '600')}
  ${font('DM Sans', 'dm-sans-latin-variable.woff2', '400 700')}
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;padding:64px 76px;display:flex;flex-direction:column;
    justify-content:space-between;background:#fcfaf6;color:#1a1816;overflow:hidden;
    font-family:'DM Sans','Plex',sans-serif;-webkit-font-smoothing:antialiased}
  .wordmark{width:290px;overflow:visible;flex:none}
  .loop{overflow:visible;flex:none}
  h1{font-family:'Literata','Plex',serif;font-weight:500;letter-spacing:-.03em;
    font-optical-sizing:auto;text-wrap:balance}
  :lang(ar) h1{font-family:'Plex','Literata',serif;font-weight:600;letter-spacing:0;line-height:1.45}
  .foot{display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
  .foot p{font-size:29px;line-height:1.4;color:#615b53}
  .foot strong{display:block;color:#1a1816;font-weight:600}
  .post h1{max-width:1000px;line-height:1.16}
  .post .loop{width:210px;margin-bottom:-12px}
  .home .main{display:flex;align-items:center;justify-content:space-between;gap:48px}
  .home h1{font-size:82px;line-height:1.1;white-space:nowrap}
  .home h2{margin-top:18px;font-size:31px;font-weight:500;color:#615b53}
  .home .loop{width:370px}
  .home .foot p{font-size:27px}
`;
const escape = text =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const page = (kind, body, lang = 'en') => `<!DOCTYPE html>
<html lang="${lang}" dir="${
  /^ar/.test(lang) ? 'rtl' : 'ltr'
}"><meta charset="utf-8">
<style>${styles}</style><body class="${kind}">${body}</body></html>`;

const home = page(
  'home',
  `${wordmark}
  <div class="main">
    <div><h1>Abdelati El Asri</h1><h2>Senior Platform &amp; Reliability Engineer</h2></div>
    ${loop}
  </div>
  <div class="foot"><p>CNCF Kubestronaut · AWS Certified Solutions Architect</p><p>kaizendae.com</p></div>`,
);
const article = ({ title, lang }) => {
  const size = title.length > 60 ? 62 : title.length > 36 ? 72 : 82;
  return page(
    'post',
    `${wordmark}
    <h1 style="font-size:${size}px">${escape(title)}</h1>
    <div class="foot"><p><strong><bdi>Abdelati El Asri</bdi></strong><bdi>kaizendae.com</bdi></p>${loop}</div>`,
    lang,
  );
};

async function draw(name, html) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'social-card-'));
  try {
    const file = path.join(folder, 'card.html');
    fs.writeFileSync(file, html);
    await run(chrome, [
      '--headless=new',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=2000',
      `--user-data-dir=${path.join(folder, 'profile')}`,
      `--screenshot=${path.join(output, `${name}.png`)}`,
      pathToFileURL(file).href,
    ]);
    console.log(`${name}.png`);
  } finally {
    fs.rmSync(folder, { recursive: true, force: true, maxRetries: 5 });
  }
}

async function main() {
  fs.mkdirSync(output, { recursive: true });
  const posts = path.join(root, 'data/blog');
  const cards = fs
    .readdirSync(posts)
    .filter(file => file.endsWith('.mdx'))
    .map(file => ({
      name: file.replace(/\.mdx$/, ''),
      data: matter(fs.readFileSync(path.join(posts, file), 'utf8')).data,
    }))
    .filter(({ data }) => data.title && data.draft !== true)
    .map(({ name, data }) => [name, article(data)]);
  cards.unshift(['home', home]);
  // Three at a time keeps the computer responsive.
  while (cards.length)
    await Promise.all(cards.splice(0, 3).map(card => draw(...card)));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
