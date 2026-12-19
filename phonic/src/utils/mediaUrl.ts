export const PHONICS_CDN_BASE = (
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    (import.meta.env.VITE_PHONICS_CDN_URL as string | undefined)) ||
  `${(
    (typeof import.meta !== 'undefined' &&
      import.meta.env &&
      (import.meta.env.VITE_R2_PUBLIC_URL as string | undefined)) ||
    'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev'
  ).replace(/\/+$/, '')}/edtechra-kids/phonics`
).replace(/\/+$/, '');

/**
 * Rewrites root-relative Phonics media paths (/assets/..., /audio/..., /images/...)
 * to Cloudflare R2 CDN URLs so zero heavy media is bundled into Firebase Hosting.
 */
export function phonicsAssetUrl(url: string): string {
  if (!url) return url;
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  if (
    url.startsWith('/assets/') ||
    url.startsWith('/audio/') ||
    url.startsWith('/images/')
  ) {
    return `${PHONICS_CDN_BASE}${url}`;
  }
  return url;
}
