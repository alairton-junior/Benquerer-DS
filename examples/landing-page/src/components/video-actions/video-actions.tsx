import { IconButton } from 'benquerer-ds';
import { Bookmark, Ellipsis, Heart, MessageCircle, Share2 } from 'lucide-react';
import type { MouseEventHandler } from 'react';
import styles from './video-actions.module.css';

interface InteractiveVideoActions {
  liked: boolean;
  saved: boolean;
  onLike: () => void;
  onComment?: MouseEventHandler<HTMLButtonElement>;
  onShare: () => void;
  onSave: () => void;
  onOptions?: MouseEventHandler<HTMLButtonElement>;
}

export function VideoActions({
  className,
  actions,
  size = 'md',
}: {
  className: string;
  actions: InteractiveVideoActions;
  size?: 'sm' | 'md';
}) {
  return (
    <div className={className}>
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={
          <Heart
            className={actions.liked ? styles.likedHeart : undefined}
            fill="currentColor"
          />
        }
        aria-label="Curtir"
        toggled={actions.liked}
        onClick={actions.onLike}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<MessageCircle />}
        aria-label="Comentários"
        inert={!actions.onComment}
        onClick={actions.onComment}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<Share2 />}
        aria-label="Compartilhar"
        onClick={actions.onShare}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<Bookmark fill="currentColor" />}
        aria-label="Salvar"
        toggled={actions.saved}
        onClick={actions.onSave}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<Ellipsis />}
        aria-label="Opções do vídeo"
        inert={!actions.onOptions}
        onClick={actions.onOptions}
      />
    </div>
  );
}
