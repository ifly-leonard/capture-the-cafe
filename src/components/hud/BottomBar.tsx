/**
 * Bottom bar: control hints only (copyright in About popup, A key).
 */

import type { FC } from 'react';

export interface Credit {
  left: string;
  right: string;
}

export interface BottomBarProps {
  areaName?: string;
}

export const BottomBar: FC<BottomBarProps> = () => {
  return (
    <footer className="hud-panel bottom-bar" role="contentinfo">
      <div className="bottom-bar-controls">
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Zoom</span>
          <span className="bottom-bar-keys">Q</span>
          <span className="bottom-bar-keys">E</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Pan</span>
          <span className="bottom-bar-keys">↑ ↓ ← →</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Spatial</span>
          <span className="bottom-bar-keys">S</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Recenter</span>
          <span className="bottom-bar-keys">R</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Menu</span>
          <span className="bottom-bar-keys">M</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Leaderboard</span>
          <span className="bottom-bar-keys">L</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">About</span>
          <span className="bottom-bar-keys">A</span>
        </div>
        <div className="bottom-bar-control">
          <span className="bottom-bar-control-label">Back</span>
          <span className="bottom-bar-keys">Esc</span>
        </div>
      </div>
    </footer>
  );
};
