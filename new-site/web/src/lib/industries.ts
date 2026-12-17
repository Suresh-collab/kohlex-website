// Photos for the industry cards, looked up by file name (no extension).
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/industries/*.jpg', { eager: true });

export const industryPhoto = (name: string): ImageMetadata => {
  const f = files[`/src/assets/industries/${name}.jpg`];
  if (!f) throw new Error(`No photo src/assets/industries/${name}.jpg`);
  return f.default;
};
