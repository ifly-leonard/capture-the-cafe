/**
 * GTA-style menu opened with M: list all cafés; choose one to flyTo + open details.
 * focusedIndex: gesture or arrow keys shuffle through the list.
 */

import { useCallback, useEffect, useRef } from 'react';
import type { FC } from 'react';
import type { Cafe } from '../../data/cafes';

const MENU_SOUND_PATH = '/sfx/menu-sound.mp3';

interface CafeMenuProps {
  cafes: Cafe[];
  selectedId: string | null;
  focusedIndex: number;
  onSelect: (cafe: Cafe) => void;
  onClose: () => void;
}

export const CafeMenu: FC<CafeMenuProps> = ({
  cafes,
  selectedId,
  focusedIndex,
  onSelect,
  onClose,
}) => {
  const menuSoundRef = useRef<HTMLAudioElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const itemRefsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = itemRefsRef.current[focusedIndex];
    if (el && listRef.current) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [focusedIndex]);

  const playMenuSound = useCallback(() => {
    try {
      if (!menuSoundRef.current) {
        menuSoundRef.current = new Audio(MENU_SOUND_PATH);
      }
      menuSoundRef.current.currentTime = 0;
      menuSoundRef.current.play().catch(() => {});
    } catch {
      // ignore
    }
  }, []);

  const handleSelect = useCallback((cafe: Cafe) => {
    onSelect(cafe);
  }, [onSelect]);

  return (
    <div className="cafe-menu-overlay" role="dialog" aria-label="Café list" aria-modal="true">
      <div className="cafe-menu-backdrop" onClick={onClose} aria-hidden />
      <div className="hud-panel cafe-menu">
        <div className="cafe-menu-header">
          <h2 className="cafe-menu-title">Cafés</h2>
          <button
            type="button"
            className="cafe-menu-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>
        <ul ref={listRef} className="cafe-menu-list">
          {cafes.map((cafe, index) => (
            <li key={cafe.id}>
              <button
                ref={(el) => { itemRefsRef.current[index] = el; }}
                type="button"
                className={`cafe-menu-item ${cafe.id === selectedId ? 'is-selected' : ''} ${index === focusedIndex ? 'is-focused' : ''}`}
                onMouseEnter={playMenuSound}
                onClick={() => handleSelect(cafe)}
              >
                <span className="cafe-menu-item-name">{cafe.name}</span>
                <span className="cafe-menu-item-meta">{cafe.area} · {cafe.workabilityScore}/100</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
