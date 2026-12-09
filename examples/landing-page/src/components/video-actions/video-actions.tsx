import { IconButton } from 'benquerer-ds';
import { Bookmark, Ellipsis, Heart, MessageCircle, Share2 } from 'lucide-react';
import type { MouseEventHandler } from 'react';

interface InteractiveVideoActions {
  liked: boolean;
  saved: boolean;
  onLike: () => void;
  onComment: MouseEventHandler<HTMLButtonElement>;
  onShare: () => void;
  onSave: () => void;
  onOptions: MouseEventHandler<HTMLButtonElement>;
}

export function VideoActions({
  className,
  actions,
}: {
  className: string;
  actions?: InteractiveVideoActions;
}) {
  const size = actions ? 'md' : 'sm';

  return (
    <div className={className} inert={!actions}>
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<Heart fill="currentColor" />}
        aria-label="Curtir"
        toggled={actions?.liked}
        onClick={actions?.onLike}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<MessageCircle />}
        aria-label="Comentários"
        onClick={actions?.onComment}
      />
      <IconButton
        emphasis="onMedia"
        size={size}
        icon={<Share2 />}
        aria-label="Compartilhar"
        onClick={actions?.onShare}
      />
      {actions && (
        <>
          <IconButton
            emphasis="onMedia"
            icon={<Bookmark fill="currentColor" />}
            aria-label="Salvar"
            toggled={actions.saved}
            onClick={actions.onSave}
          />
          <IconButton
            emphasis="onMedia"
            icon={<Ellipsis />}
            aria-label="Opções do vídeo"
            onClick={actions.onOptions}
          />
        </>
      )}
    </div>
  );
}
