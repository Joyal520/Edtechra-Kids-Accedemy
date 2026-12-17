export const R2_PUBLIC_URL = (
  (import.meta.env.VITE_R2_PUBLIC_URL as string | undefined) ||
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev'
).replace(/\/+$/, '');

export function r2MediaUrl(r2Key: string): string {
  return `${R2_PUBLIC_URL}/${r2Key.replace(/^\/+/, '')}`;
}
