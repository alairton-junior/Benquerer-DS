import { CirclePlay, EyeOff } from 'lucide-react';
import type { ComponentPropsWithRef } from 'react';
import { Avatar } from '../Avatar/Avatar.js';
import type { AvatarProps } from '../Avatar/Avatar.js';
import { Text } from '../Text/Text.js';
import styles from './Card.module.css';

export interface CardProps extends Omit<
  ComponentPropsWithRef<'a'>,
  'children' | 'href' | 'title' | 'type'
> {
  type?: 'video';
  href: string;
  title: string;
  author: string;
  avatar?: Pick<AvatarProps, 'src' | 'initials'>;
  duration: string;
  durationLabel?: string;
  thumbnail?: string;
  sensitive?: boolean;
}

export function Card({
  type = 'video',
  href,
  title,
  author,
  avatar,
  duration,
  durationLabel,
  thumbnail,
  sensitive,
  className,
  ...props
}: CardProps) {
  return (
    <a
      {...props}
      href={href}
      className={[styles.card, className].filter(Boolean).join(' ')}
      data-type={type}
    >
      <span
        className={styles.thumbnail}
        data-sensitive={sensitive || undefined}
      >
        {sensitive ? (
          <>
            <EyeOff className={styles.icon} aria-hidden="true" />
            <Text as="span" variant="label-sm" tone="inherit">
              Conteúdo sensível
            </Text>
          </>
        ) : thumbnail ? (
          <img src={thumbnail} alt="" className={styles.image} />
        ) : (
          <CirclePlay className={styles.icon} aria-hidden="true" />
        )}
        <span
          className={styles.duration}
          aria-hidden={durationLabel ? true : undefined}
        >
          <Text as="span" variant="label-sm" tone="inherit">
            {duration}
          </Text>
        </span>
        {durationLabel && (
          <span className={styles.visuallyHidden}>{durationLabel}</span>
        )}
      </span>
      <Text as="span" variant="label-lg">
        {title}
      </Text>
      <span className={styles.author}>
        <Avatar {...avatar} name={author} size="xs" aria-hidden="true" />
        <Text as="span" variant="body-sm" tone="secondary">
          {author}
        </Text>
      </span>
    </a>
  );
}
