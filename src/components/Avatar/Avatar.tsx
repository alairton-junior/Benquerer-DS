import { Avatar as AvatarPrimitive } from 'radix-ui';
import { UserRound } from 'lucide-react';
import type { ComponentPropsWithRef } from 'react';
import styles from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export interface AvatarProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children' | 'role' | 'aria-label'
> {
  name: string;
  src?: string;
  initials?: string;
  size?: AvatarSize;
  content?: 'image' | 'initials' | 'fallback';
  status?: AvatarStatus;
  showStatus?: boolean;
}

const statusLabels: Record<AvatarStatus, string> = {
  online: 'Online',
  away: 'Ausente',
  busy: 'Ocupado',
  offline: 'Offline',
};

const graphemes = new Intl.Segmenter('pt-BR', { granularity: 'grapheme' });

function initialsFor(name: string, initials?: string) {
  const words = name.trim().split(/\s+/u).filter(Boolean);
  const takeFirst = (word = '') =>
    [...graphemes.segment(word)][0]?.segment ?? '';
  const abbreviation =
    words.length > 1
      ? takeFirst(words[0]) + takeFirst(words.at(-1))
      : takeFirst(words[0]);
  const text = (initials?.trim() || abbreviation).toLocaleUpperCase('pt-BR');
  return [...graphemes.segment(text)]
    .slice(0, 2)
    .map(({ segment }) => segment)
    .join('');
}

export function Avatar({
  name,
  src,
  initials,
  size = 'md',
  content = src ? 'image' : 'initials',
  status,
  showStatus = Boolean(status),
  className,
  ...props
}: AvatarProps) {
  const displayedStatus = showStatus ? status : undefined;
  const label = displayedStatus
    ? `${name}, ${statusLabels[displayedStatus]}`
    : name;
  const fallback = content === 'fallback' ? '' : initialsFor(name, initials);

  return (
    <AvatarPrimitive.Root
      {...props}
      role="img"
      aria-label={label}
      className={className ? styles.avatar + ' ' + className : styles.avatar}
      data-size={size}
    >
      <span className={styles.surface} aria-hidden="true">
        {content === 'image' && src && (
          <AvatarPrimitive.Image
            key={src}
            src={src}
            alt=""
            className={styles.image}
          />
        )}
        <AvatarPrimitive.Fallback className={styles.fallback}>
          {fallback || <UserRound className={styles.icon} aria-hidden="true" />}
        </AvatarPrimitive.Fallback>
      </span>
      {displayedStatus && (
        <span
          className={styles.status}
          data-status={displayedStatus}
          aria-hidden="true"
        />
      )}
    </AvatarPrimitive.Root>
  );
}
