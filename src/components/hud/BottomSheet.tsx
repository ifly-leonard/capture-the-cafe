/**
 * Bottom sheet: cafe name, area, workability score, and no-op buttons.
 * Shown when a marker is selected; close button clears selection.
 * Uses CSS classes for enter/exit animation (see map.css).
 */

import { useEffect, useState, type FC } from 'react';
import type { Cafe } from '../../data/cafes';

interface BottomSheetProps {
  cafe: Cafe | null;
  isClosing: boolean;
  onClose: () => void;
}

export const BottomSheet: FC<BottomSheetProps> = ({ cafe, isClosing, onClose }) => {
  const [enterActive, setEnterActive] = useState(false);

  useEffect(() => {
    if (!cafe) return;
    setEnterActive(false);
    const id = requestAnimationFrame(() => setEnterActive(true));
    return () => cancelAnimationFrame(id);
  }, [cafe?.id]);

  if (!cafe) return null;

  const handleOpenGallery = () => {
    // No-op for Phase 0
  };

  const handleViewInAR = () => {
    // No-op for Phase 0
  };

  const animClass = isClosing
    ? 'bottom-sheet-exit-active'
    : enterActive
      ? 'bottom-sheet-enter-active'
      : 'bottom-sheet-enter';

  return (
    <div
      className={`hud-panel bottom-sheet-panel ${animClass}`}
      role="dialog"
      aria-label={`Details for ${cafe.name}`}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h2 className="bottom-sheet-title">{cafe.name}</h2>
          <p className="bottom-sheet-meta">{cafe.area}</p>
          <p className="bottom-sheet-score">
            Workability: <strong>{cafe.workabilityScore}</strong>/100
          </p>
        </div>
        <button type="button" onClick={onClose} className="bottom-sheet-close" aria-label="Close">
          ×
        </button>
      </div>
      <div className="bottom-sheet-actions">
        <button type="button" onClick={handleOpenGallery} className="bottom-sheet-btn">
          Open Gallery
        </button>
        <button type="button" onClick={handleViewInAR} className="bottom-sheet-btn">
          View in AR
        </button>
      </div>
    </div>
  );
};
