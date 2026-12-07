import { profile } from '../data/portfolio';

const initials = profile.fullName
  .split(' ')
  .map((w) => w[0])
  .join('')
  .toUpperCase();

/**
 * The profile portrait. Shows the real photo when `profile.portrait.src` is set in
 * src/data/portfolio.ts; otherwise a silhouette placeholder with the initials.
 * `className` is applied to either, so the existing hero/intro layouts keep working.
 */
export default function Portrait({ className = '', sizes, alt, eager = false }: { className?: string; sizes?: string; alt?: string; eager?: boolean }) {
  const { src, srcSet } = profile.portrait;
  if (src) {
    return <img src={src} srcSet={srcSet || undefined} sizes={sizes} alt={alt ?? profile.portrait.alt} loading={eager ? 'eager' : 'lazy'} className={className} />;
  }
  return (
    <svg viewBox="0 0 400 500" className={className} role="img" aria-label="Photo placeholder" data-placeholder="portrait">
      <defs>
        <linearGradient id="ph-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a0f24" />
          <stop offset="1" stopColor="#14060a" />
        </linearGradient>
      </defs>
      <path d="M40 500 C40 390 110 330 200 330 C290 330 360 390 360 500 Z" fill="url(#ph-body)" stroke="#ff3d5a" strokeOpacity="0.35" />
      <circle cx="200" cy="200" r="86" fill="url(#ph-body)" stroke="#ff3d5a" strokeOpacity="0.35" />
      <text x="200" y="228" textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize="84" letterSpacing="4" fill="#f4f1ec" fillOpacity="0.9">
        {initials}
      </text>
      <text x="200" y="440" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" letterSpacing="4" fill="#a7a6ad">
        PHOTO PLACEHOLDER
      </text>
    </svg>
  );
}
