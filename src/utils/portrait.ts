import type { PortraitSettings } from '@/data/profile';

export const center = { x: 50, y: 50, zoom: 1 };

export async function readPortrait(file: File): Promise<PortraitSettings> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('Choose a JPEG, PNG or WebP image.');
  }
  if (file.size > 12 * 1024 * 1024) throw new Error('The image must be smaller than 12 MB.');

  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode().catch(() => {
      throw new Error('This image could not be read. Choose another file.');
    });
    const w = image.naturalWidth;
    const h = image.naturalHeight;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx || Math.min(w, h) < 2) throw new Error('This image could not be processed.');

    // Re-encode to remove camera metadata. Keep the full frame for non-destructive recropping.
    for (const size of [1600, 1280, 1024, 800]) {
      const factor = Math.min(1, size / Math.max(w, h));
      canvas.width = Math.max(1, Math.round(w * factor));
      canvas.height = Math.max(1, Math.round(h * factor));
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      let src = canvas.toDataURL('image/webp', 0.87);
      // WebKit may fall back to PNG, which can exceed the local storage budget.
      if (src.startsWith('data:image/png') && src.length > 900000) {
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        src = canvas.toDataURL('image/jpeg', 0.85);
      }
      if (src.length <= 900000 && src.startsWith('data:image/')) return { src, ...center };
    }
    throw new Error('Choose a smaller image to fit in this browser.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
