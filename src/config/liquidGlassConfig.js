/**
 * Header optical glass.
 *
 * The SVG displacement filter bends the backdrop across the header surface
 * (see SiteHeader.jsx / SiteHeader.css). The value is in pixels.
 *
 * The glass stays transparent with a subtle blur so the refraction remains
 * visible without a frosted surface or bright outline.
 */
export const liquidGlassConfig = Object.freeze({
  refractionStrength: 28,
  scrollStrength: 52,
});
