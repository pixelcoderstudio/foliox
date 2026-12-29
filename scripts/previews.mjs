// Generate tiny filmstrip images with the browser already used by the test suite.
import { chromium } from '@playwright/test';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const source = 'public/images';
const output = 'public/previews';
const reserved = /^(portrait.*|paper|orbit-front|orbit-back)\.webp$/;
const names = (await readdir(source)).filter((file) => file.endsWith('.webp') && !reserved.test(file)).sort();
const browser = await chromium.launch();
try {
  await mkdir(output, { recursive: true });
  const page = await browser.newPage();
  for (const file of names) {
    const sourceImage = await readFile(`${source}/${file}`);
    const preview = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/webp;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(180, image.naturalWidth);
      canvas.height = Math.round((canvas.width * image.naturalHeight) / image.naturalWidth);
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/webp', 0.79).split(',')[1];
    }, sourceImage.toString('base64'));
    await writeFile(`${output}/${file}`, Buffer.from(preview, 'base64'));
  }
  const keys = names.map((file) => file.slice(0, -5));
  await writeFile('src/data/previews.json', JSON.stringify(keys, null, 2) + '\n');
  console.log(`Generated ${keys.length} local gallery previews.`);
} finally {
  await browser.close();
}
