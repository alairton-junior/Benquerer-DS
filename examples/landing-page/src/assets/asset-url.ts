const files = import.meta.glob<string>('./**/*.{svg,png,jpg,mp4}', {
  eager: true,
  import: 'default',
  query: '?url',
});

export function asset(name: string): string | undefined {
  return files[`./${name}`];
}
