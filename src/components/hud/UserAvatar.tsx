/**
 * User avatar: initials for a leader (Leo → L, Arun → A) or "open" state for capture.
 */

import type { FC } from 'react';

export type AvatarSize = 'sm' | 'md';

interface UserAvatarProps {
  /** Leader display name; undefined = open for capture */
  name?: string | null;
  size?: AvatarSize;
  className?: string;
}

function getInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  return trimmed.charAt(0).toUpperCase();
}

export const UserAvatar: FC<UserAvatarProps> = ({ name, size = 'md', className = '' }) => {
  const isOpen = name == null || name === '';
  const initial = isOpen ? '?' : getInitial(name);
  const sizeClass = size === 'sm' ? 'user-avatar--sm' : 'user-avatar--md';
  const openClass = isOpen ? 'user-avatar--open' : '';

  return (
    <div
      className={`user-avatar ${sizeClass} ${openClass} ${className}`.trim()}
      role="img"
      aria-label={isOpen ? 'Open for capture' : `Avatar for ${name}`}
    >
      <span className="user-avatar-initial">{initial}</span>
    </div>
  );
};
