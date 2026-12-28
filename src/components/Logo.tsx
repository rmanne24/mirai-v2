import { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * The official Mirai logo can be dropped in at /public/images/mirai-logo.png.
 * Until that file is supplied, a typographic fallback is shown in the same slot.
 */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const [hasLogo, setHasLogo] = useState(true);

  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="Mirai Life Sciences — Home">
      {hasLogo ? (
        <img
          src="/images/mirai-logo.png"
          alt="Mirai Life Sciences Private Limited"
          className="logo__image"
          onError={() => setHasLogo(false)}
        />
      ) : (
        <span className="logo__fallback" aria-hidden="true">
          <span className="logo__word">MIRAI</span>
          <span className="logo__rule" />
          <span className="logo__sub">LIFE SCIENCES</span>
        </span>
      )}
    </Link>
  );
}
