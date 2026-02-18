/**
 * About popup (A key): what it does, story, packages & acknowledgements, copyright.
 */

import type { FC } from 'react';
import type { Credit } from './BottomBar';

interface AboutPopupProps {
  credits: [Credit, Credit];
  creditIndex: number;
  onClose: () => void;
}

const PACKAGES = [
  { name: 'React', url: 'https://react.dev', note: 'UI library' },
  { name: 'React Router', url: 'https://reactrouter.com', note: 'Routing' },
  { name: 'Leaflet', url: 'https://leafletjs.com', note: 'Maps' },
  { name: 'react-leaflet', url: 'https://react-leaflet.js.org', note: 'React bindings for Leaflet' },
  { name: 'leaflet-providers', url: 'https://github.com/leaflet-extras/leaflet-providers', note: 'Tile layer presets' },
  { name: 'Vite', url: 'https://vite.dev', note: 'Build tool' },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org', note: 'Type safety' },
  { name: 'MediaPipe Tasks Vision', url: 'https://developers.google.com/mediapipe', note: 'Hand tracking for spatial controls' },
  { name: 'Sileo', url: 'https://github.com/nicksrandall/sileo', note: 'AR / 3D' },
] as const;

export const AboutPopup: FC<AboutPopupProps> = ({ credits, creditIndex, onClose }) => {
  return (
    <div className="about-overlay" role="dialog" aria-labelledby="about-title" aria-modal="true">
      <div className="about-backdrop" onClick={onClose} aria-hidden />
      <div className="hud-panel about-panel">
        <div className="about-header">
          <h2 id="about-title" className="about-title">About</h2>
          <button
            type="button"
            className="about-close"
            onClick={onClose}
            aria-label="Close about"
          >
            ×
          </button>
        </div>

        <div className="about-credit-wrap">
          {credits.map((credit, i) => (
            <div
              key={i}
              className={`about-credit-line ${creditIndex === i ? 'about-credit-line-visible' : ''}`}
              style={{ opacity: creditIndex === i ? 1 : 0 }}
              aria-hidden={creditIndex !== i}
            >
              {credit.left}
              {' with '}
              <span className="credit-heart" title="❤️">❤️</span>
              {' by '}
              {credit.right}
            </div>
          ))}
        </div>

        <section className="about-section">
          <h3 className="about-section-title">What it does</h3>
          <p className="about-text">
            Capture the Café is a map of cafés in Chennai. Browse locations, see workability scores,
            open a gallery and view in AR. Use the menu to jump to any café, pan with arrow keys or
            hand tracking in spatial mode, and recenter with R.
          </p>
        </section>

        <section className="about-section">
          <h3 className="about-section-title">Story</h3>
          <p className="about-text">
            Arun posted a story asking if he should make a directory. Leo had an idea. The MVP was
            coded in 50 minutes on 19 February 2026 at 1:00 AM, when Leo was getting ready to go to bed.
          </p>
        </section>

        <section className="about-section">
          <h3 className="about-section-title">Packages & acknowledgements</h3>
          <ul className="about-package-list">
            {PACKAGES.map((pkg) => (
              <li key={pkg.name}>
                <a href={pkg.url} target="_blank" rel="noopener noreferrer" className="about-package-link">
                  {pkg.name}
                </a>
                {' — '}
                <span className="about-package-note">{pkg.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="about-hint">Press <kbd>A</kbd> or <kbd>Esc</kbd> to close</p>
      </div>
    </div>
  );
};
