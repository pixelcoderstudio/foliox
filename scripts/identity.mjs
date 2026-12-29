// Rebuild the tab icons and editorial link preview using the same mark and fonts as the site.
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

// An ICO directory followed by one PNG per display size.
function packIcons(frames) {
  const directory = Buffer.alloc(6 + frames.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(frames.length, 4);
  let offset = directory.length;
  frames.forEach(({ size, png }, index) => {
    const start = 6 + index * 16;
    directory[start] = directory[start + 1] = size;
    directory.writeUInt16LE(1, start + 4);
    directory.writeUInt16LE(32, start + 6);
    directory.writeUInt32LE(png.length, start + 8);
    directory.writeUInt32LE(offset, start + 12);
    offset += png.length;
  });
  return Buffer.concat([directory, ...frames.map((frame) => frame.png)]);
}

async function rasterize(page, svg, size) {
  const data = await page.evaluate(
    async ({ svg, size }) => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const image = new Image();
      image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
      await image.decode();
      canvas.getContext('2d').drawImage(image, 0, 0, size, size);
      return canvas.toDataURL('image/png').split(',')[1];
    },
    { svg, size },
  );
  return Buffer.from(data, 'base64');
}

async function renderCover(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const mark = document.querySelector('.masthead .wordmark');
    const art = document.querySelector('.hero-art');
    const byline = document.querySelector('.hero-byline');
    await art.querySelector('img').decode();
    const cover = document.createElement('div');
    cover.className = 'hero-plane cover';
    cover.append(mark, byline, art);
    document.body.replaceChildren(cover);
  });
  await page.addStyleTag({
    content: `
    .cover { height:630px; display:flex; flex-direction:column; align-items:flex-start; justify-content:center; padding-left:65px; border:none; }
    .cover .wordmark { font-size:178px; letter-spacing:-.06em; margin-left:-.052em; }
    .cover .hero-byline { margin:24px 0 0; font-size:23px; }
    .cover .hero-art { width:610px; height:610px; max-height:none; }
  `,
  });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.screenshot({ path: 'public/foliox-cover.jpg', type: 'jpeg', quality: 91 });
}

const server = await createServer({
  server: { host: '127.0.0.1', port: 0, watch: null, hmr: false },
  cacheDir: 'node_modules/.vite-identity',
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  const { faviconSVG } = await server.ssrLoadModule('/src/assets/identity.ts');
  const { defaultProfile } = await server.ssrLoadModule('/src/data/profile.ts');
  const icon = (kind) => faviconSVG(defaultProfile.accent, kind);
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await writeFile('public/favicon.svg', `${icon('tab')}\n`);
  await writeFile('public/foliox.svg', `${icon('pinned')}\n`);
  const frames = [];
  for (const size of [16, 32, 48]) {
    const png = await rasterize(page, icon('tab'), size);
    frames.push({ size, png });
    if (size === 32) await writeFile('public/favicon-32x32.png', png);
  }
  await writeFile('public/favicon.ico', packIcons(frames));
  for (const [filename, size, kind] of [
    ['apple-touch-icon', 180, 'touch'],
    ['icon-192', 192, 'tab'],
    ['icon-512', 512, 'tab'],
    ['icon-maskable-512', 512, 'maskable'],
  ]) {
    await writeFile(`public/${filename}.png`, await rasterize(page, icon(kind), size));
  }
  await renderCover(page, server.resolvedUrls.local[0]);
  console.log('FolioX icons and social cover written to public/.');
} finally {
  await browser?.close();
  await server.close();
}
