/**
 * GTA-style top bar: title + mini legend (cafés count) + Spatial toggle.
 */

import type { FC } from 'react';

interface TopHudProps {
  cafeCount: number;
  spatialEnabled: boolean;
  onToggleSpatial: () => void;
  handTrackingError?: string | null;
}

export const TopHud: FC<TopHudProps> = ({ cafeCount, spatialEnabled, onToggleSpatial, handTrackingError }) => {
  return (
    <header className="hud-panel top-hud">
      <h1 className="top-hud-title">Chennai · Cafés</h1>
      <div className="top-hud-right">
        {handTrackingError && (
          <span className="top-hud-error" title={handTrackingError}>
            {handTrackingError}
          </span>
        )}
        <button
          type="button"
          className={`top-hud-spatial ${spatialEnabled ? 'is-on' : ''}`}
          onClick={onToggleSpatial}
          aria-pressed={spatialEnabled}
          aria-label="Toggle spatial / hand pan"
        >
          Spatial
        </button>
        <div className="top-hud-legend">
          <span className="top-hud-legend-dot" aria-hidden />
          <span>{cafeCount} spots</span>
        </div>
      </div>
    </header>
  );
};
