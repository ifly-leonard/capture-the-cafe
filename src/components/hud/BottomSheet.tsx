/**
 * Bottom sheet: cafe name, area, workability score, and no-op buttons.
 * Shown when a marker is selected; close button clears selection.
 * Uses CSS classes for enter/exit animation (see map.css).
 */

import { useEffect, useState, type FC } from 'react';
import { sileo } from 'sileo';
import type { Cafe } from '../../data/cafes';
import { UserAvatar } from './UserAvatar';

const GALLERY_TOAST = {
  title: 'Open Gallery',
  description: 'Browse photos of this café. We’re brewing this one up — coming soon! ☕',
};
const AR_TOAST = {
  title: 'View in AR',
  description: 'See this café in augmented reality. Almost there, stay tuned! ✨',
};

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
    sileo.error(GALLERY_TOAST);
  };

  const handleViewInAR = () => {
    sileo.error(AR_TOAST);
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
