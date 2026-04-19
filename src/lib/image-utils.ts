const MAX_DIMENSION = 2000;
const THUMBNAIL_DIMENSION = 200;
const JPEG_QUALITY = 0.75;
const THUMBNAIL_QUALITY = 0.6;

export async function compressImage(file: File | Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = getScaledDimensions(
    bitmap.width,
    bitmap.height,
    MAX_DIMENSION
  );

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return canvas.convertToBlob({ type: "image/jpeg", quality: JPEG_QUALITY });
}

export async function generateThumbnail(file: File | Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = getScaledDimensions(
    bitmap.width,
    bitmap.height,
    THUMBNAIL_DIMENSION
  );

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return canvas.convertToBlob({
    type: "image/jpeg",
    quality: THUMBNAIL_QUALITY,
  });
}

export async function preprocessForOCR(file: File | Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = getScaledDimensions(
    bitmap.width,
    bitmap.height,
    MAX_DIMENSION
  );

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  // Grayscale + contrast boost for OCR
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const contrast = ((gray / 255 - 0.5) * 1.5 + 0.5) * 255;
    const val = Math.max(0, Math.min(255, contrast));
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
  }
  ctx.putImageData(imageData, 0, 0);

  return canvas.convertToBlob({ type: "image/jpeg", quality: 0.9 });
}

export function blobToURL(blob: Blob): string {
  return URL.createObjectURL(blob);
}

function getScaledDimensions(
  w: number,
  h: number,
  maxDim: number
): { width: number; height: number } {
  if (w <= maxDim && h <= maxDim) return { width: w, height: h };
  const ratio = Math.min(maxDim / w, maxDim / h);
  return {
    width: Math.round(w * ratio),
    height: Math.round(h * ratio),
  };
}
