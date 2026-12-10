import { Avatar, IconButton, Text } from 'benquerer-ds';
import { Play, Volume2, VolumeX } from 'lucide-react';
import type { MouseEvent } from 'react';
import { asset } from '../../../../assets/asset-url';
import { VideoActions } from '../../../../components/video-actions/video-actions';
import type { Post } from '../../../../data/demo-posts';
import { useFeedPlayback } from './use-feed-playback';
import styles from './feed-post.module.css';

export type PostAction = 'comments' | 'options' | 'profile';

export interface FeedPostProps {
  post: Post;
  liked: boolean;
  saved: boolean;
  captions: boolean;
  active: boolean;
  compact: boolean;
  muted: boolean;
  onToggleSound: () => void;
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
  onOpen: (action: PostAction, post: Post, trigger: HTMLElement) => void;
}

export function FeedPost({
  post,
  liked,
  saved,
  captions,
  active,
  compact,
  muted,
  onToggleSound,
  onLike,
  onSave,
  onShare,
  onOpen,
}: FeedPostProps) {
  const source = asset(post.video);
  const {
    item,
    media,
    playing,
    progress,
    mediaFailed,
    update,
    togglePlayback,
  } = useFeedPlayback(source, active);
  const hasVideo = Boolean(source && !mediaFailed);

  function open(action: PostAction, event: MouseEvent<HTMLButtonElement>) {
    onOpen(action, post, event.currentTarget);
  }

  return (
    <article
      ref={item}
      id={post.id}
      className={styles.post}
      data-compact={compact || undefined}
      aria-label={`Publicação de ${post.creator.name}`}
    >
      {hasVideo && (
        <video
          ref={media}
          className={styles.media}
          src={source}
          preload="metadata"
          muted={muted}
          playsInline
          aria-label={`Vídeo de ${post.creator.name}`}
          {...update}
        />
      )}
      <div className={styles.scrim} aria-hidden="true" />
      <VideoActions
        className={styles.actions}
        actions={{
          liked,
          saved,
          onLike,
          onSave,
          onShare,
          onComment: (event) => open('comments', event),
          onOptions: (event) => open('options', event),
        }}
      />
      {hasVideo && (
        <>
          <button
            type="button"
            className={styles.videoPlayback}
            aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            onClick={togglePlayback}
          >
            {playing === false && (
              <span className={styles.playIcon} aria-hidden="true">
                <Play fill="currentColor" />
              </span>
            )}
          </button>
          <IconButton
            className={styles.soundButton}
            emphasis="onMedia"
            aria-label={muted ? 'Ativar som' : 'Silenciar vídeo'}
            icon={muted ? <VolumeX /> : <Volume2 />}
            onClick={onToggleSound}
            size="sm"
          />
        </>
      )}
      {captions && (
        <Text variant="body-sm" tone="inherit" className={styles.caption}>
          {post.caption}
        </Text>
      )}
      <div className={styles.postCopy}>
        <button
          type="button"
          className={styles.author}
          onClick={(event) => open('profile', event)}
        >
          <Avatar
            name={post.creator.name}
            initials={post.creator.initials}
            src={asset(post.creator.avatar)}
            size="sm"
            aria-hidden="true"
          />
          <Text as="span" variant="label-lg" tone="inherit">
            {post.creator.name}
          </Text>
        </button>
        <Text variant="body-sm" tone="inherit">
          {post.caption}
        </Text>
        {!hasVideo && (
          <Text variant="label-sm" tone="inherit">
            Vídeo indisponível.
          </Text>
        )}
        <Text variant="label-sm" tone="inherit">
          ♪ Som original · {post.creator.name}
        </Text>
      </div>
      {hasVideo && (
        <progress
          className={styles.progress}
          aria-label="Progresso do vídeo"
          max={1}
          value={progress}
        />
      )}
    </article>
  );
}
