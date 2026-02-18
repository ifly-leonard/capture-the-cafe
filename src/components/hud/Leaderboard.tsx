/**
 * Full-page translucent leaderboard: one row per cafe with leader name.
 * Keyboard: Esc close, ↑/↓ navigate, Enter select cafe (fly to + close).
 */

import { useCallback, useEffect, useRef } from 'react';
import type { FC } from 'react';
import type { Cafe } from '../../data/cafes';
import { UserAvatar } from './UserAvatar';

interface LeaderboardProps {
  cafes: Cafe[];
  focusedIndex: number;
  selectedId: string | null;
  onSelect: (cafe: Cafe) => void;
  onClose: () => void;
}

export const Leaderboard: FC<LeaderboardProps> = ({
  cafes,
  focusedIndex,
  selectedId,
  onSelect,
  onClose,
}) => {
  const listRef = useRef<HTMLUListElement | null>(null);
  const itemRefsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = itemRefsRef.current[focusedIndex];
    if (el && listRef.current) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [focusedIndex]);

  const handleSelect = useCallback(
    (cafe: Cafe) => {
      onSelect(cafe);
      onClose();
    },
    [onSelect, onClose]
  );

  return (
    <div
      className="leaderboard-overlay"
      role="dialog"
      aria-label="Leaderboard – leader per café"
      aria-modal="true"
    >
      <div className="leaderboard-backdrop" onClick={onClose} aria-hidden />
      <div className="hud-panel leaderboard-panel">
        <div className="leaderboard-header">
          <h2 className="leaderboard-title">Leaderboard</h2>
          <button
            type="button"
            className="leaderboard-close"
            onClick={onClose}
            aria-label="Close leaderboard"
          >
            ×
          </button>
        </div>
        <p className="leaderboard-hint">↑ ↓ move · Enter select · Esc close</p>
        <ul ref={listRef} className="leaderboard-list">
          {cafes.map((cafe, index) => (
            <li key={cafe.id}>
              <button
                ref={(el) => {
                  itemRefsRef.current[index] = el;
                }}
                type="button"
                className={`leaderboard-item ${cafe.id === selectedId ? 'is-selected' : ''} ${index === focusedIndex ? 'is-focused' : ''}`}
                onClick={() => handleSelect(cafe)}
              >
                <span className="leaderboard-item-cafe">{cafe.name}</span>
                <span className="leaderboard-item-leader">
                  <UserAvatar name={cafe.leader} size="sm" />
                  <span>{cafe.leader ?? 'Open for capture'}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
