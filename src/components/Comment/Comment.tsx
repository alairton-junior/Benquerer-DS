import type { ComponentPropsWithRef } from 'react';
import { Avatar } from '../Avatar/Avatar.js';
import type { AvatarProps } from '../Avatar/Avatar.js';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import styles from './Comment.module.css';

export interface CommentProps extends Omit<
  ComponentPropsWithRef<'article'>,
  'children'
> {
  author: string;
  timestamp: string;
  dateTime?: string;
  content: string;
  level?: 'root' | 'reply';
  avatar?: Pick<AvatarProps, 'src' | 'initials'>;
  replyLabel?: string;
  onReply?: () => void;
  likeLabel?: string;
  liked?: boolean;
  onLike?: () => void;
}

export function Comment({
  author,
  timestamp,
  dateTime,
  content,
  level = 'root',
  avatar,
  replyLabel = 'Responder',
  onReply,
  likeLabel = 'Curtir',
  liked,
  onLike,
  className,
  ...props
}: CommentProps) {
  return (
    <article
      {...props}
      className={[styles.comment, className].filter(Boolean).join(' ')}
      data-level={level}
    >
      <Avatar {...avatar} name={author} size="sm" aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.identity}>
          <Text as="strong" variant="label-md">
            {author}
          </Text>
          <time dateTime={dateTime} className={styles.time}>
            <span aria-hidden="true">· </span>
            {timestamp}
          </time>
        </div>
        <Text variant="body-sm">{content}</Text>
        {(onReply || onLike) && (
          <div className={styles.actions}>
            {onReply && (
              <Button variant="ghost" size="sm" onClick={onReply}>
                {replyLabel}
              </Button>
            )}
            {onLike && (
              <Button
                variant="ghost"
                size="sm"
                aria-pressed={liked}
                onClick={onLike}
              >
                {likeLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
