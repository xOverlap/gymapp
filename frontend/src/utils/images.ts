export function buildImageSrc(
  mimeType?: string | null,
  base64?: string | null,
): string | undefined {
  if (!mimeType || !base64) {
    return undefined;
  }
  return `data:${mimeType};base64,${base64}`;
}






