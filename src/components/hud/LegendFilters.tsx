/**
 * GTA-style right-side legend/filter panel.
 * Toggles: Cafés (all), Workability High (80+), Medium (60–79), Low (&lt;60).
 * Ready to add "Captured" / "Uncaptured" for CTF later.
 */

import type { FC } from 'react';

export interface FilterState {
  cafes: boolean;
  high: boolean;
  medium: boolean;
  low: boolean;
}

interface LegendFiltersProps {
  filters: FilterState;
  onToggle: (key: keyof FilterState) => void;
  counts: { high: number; medium: number; low: number };
}

export const LegendFilters: FC<LegendFiltersProps> = ({ filters, onToggle, counts }) => {
  return (
    <aside className="hud-panel legend-filters" aria-label="Map legend and filters">
      <div className="legend-filters-title">Filters</div>
      <ul className="legend-filters-list">
        <li className="legend-filters-row">
          <button
            type="button"
            className={`legend-filters-toggle ${filters.cafes ? 'is-on' : ''}`}
            onClick={() => onToggle('cafes')}
            aria-pressed={filters.cafes}
            aria-label="Toggle all cafés"
          >
            <span className="legend-filters-icon legend-filters-icon-cafe" aria-hidden />
            <span className="legend-filters-label">Cafés</span>
          </button>
        </li>
        <li className="legend-filters-row">
          <button
            type="button"
            className={`legend-filters-toggle ${filters.high ? 'is-on' : ''}`}
            onClick={() => onToggle('high')}
            aria-pressed={filters.high}
            aria-label="Toggle workability 80+"
          >
            <span className="legend-filters-icon legend-filters-icon-high" aria-hidden />
            <span className="legend-filters-label">Workability 80+</span>
            <span className="legend-filters-count">{counts.high}</span>
          </button>
        </li>
        <li className="legend-filters-row">
          <button
            type="button"
            className={`legend-filters-toggle ${filters.medium ? 'is-on' : ''}`}
            onClick={() => onToggle('medium')}
            aria-pressed={filters.medium}
            aria-label="Toggle workability 60–79"
          >
            <span className="legend-filters-icon legend-filters-icon-medium" aria-hidden />
            <span className="legend-filters-label">Workability 60–79</span>
            <span className="legend-filters-count">{counts.medium}</span>
          </button>
        </li>
        <li className="legend-filters-row">
          <button
            type="button"
            className={`legend-filters-toggle ${filters.low ? 'is-on' : ''}`}
            onClick={() => onToggle('low')}
            aria-pressed={filters.low}
            aria-label="Toggle workability under 60"
          >
            <span className="legend-filters-icon legend-filters-icon-low" aria-hidden />
            <span className="legend-filters-label">Workability &lt;60</span>
            <span className="legend-filters-count">{counts.low}</span>
          </button>
        </li>
      </ul>
    </aside>
  );
};
