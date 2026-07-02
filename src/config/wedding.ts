/**
 * Wedding Invitation Configuration
 * ─────────────────────────────────
 * Shared settings for both English and Arabic versions.
 * Names, photos, and countdown date live here.
 * All text/wording is in src/config/translations.ts
 */

export const weddingConfig = {
  groomName: 'Kerlos Rady',
  brideName: 'Christina Tarek',

  /** ISO date for countdown — July 18, 2026 at 8:00 PM Cairo time (UTC+3) */
  countdownTarget: '2026-07-18T20:00:00+03:00',

  mapsUrl: 'https://maps.app.goo.gl/zyrmqBjgEGvy3Q5F9',

  /**
   * Place your 3 photos in: public/images/
   *   - photo-1.jpg  (hero carousel — main couple photo)
   *   - photo-2.jpg  (gallery)
   *   - photo-3.jpg  (gallery)
   */
  photos: [
    { src: '/images/photo-1.jpg', alt: 'Couple portrait' },
    { src: '/images/photo-2.jpg', alt: 'Engagement moment' },
    { src: '/images/photo-3.jpg', alt: 'Together' },
  ],

  photoFallbacks: [
    '/images/photo-1.svg',
    '/images/photo-2.svg',
    '/images/photo-3.svg',
  ],
} as const
