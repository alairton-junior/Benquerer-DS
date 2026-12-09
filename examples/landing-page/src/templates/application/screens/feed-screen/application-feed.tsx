import {
  Avatar,
  BreakReminder,
  Button,
  Chip,
  IconButton,
  Text,
} from 'benquerer-ds';
import {
  Bookmark,
  Captions,
  Ellipsis,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, RefObject } from 'react';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import { useFeedBreak } from '../../../../hooks/use-feed-break';
import styles from './application-feed.module.css';

export type FeedKind = 'following' | 'recommended';
export type PostAction = 'comments' | 'options' | 'profile';

interface FeedPostProps {
  post: Post;
  liked: boolean;
  saved: boolean;
  captions: boolean;
  active: boolean;
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
  onOpen: (action: PostAction, post: Post, trigger: HTMLElement) => void;
  onWatched: () => void;
}

function FeedPost({
  post,
  liked,
  saved,
  captions,
  active,
  onLike,
  onSave,
  onShare,
  onOpen,
  onWatched,
}: FeedPostProps) {
  const item = useRef<HTMLElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const pausedByUser = useRef(false);
  const [progress, setProgress] = useState(0);
  const [mediaFailed, setMediaFailed] = useState(false);
  const source = asset(post.video);

  useEffect(() => {
    const target = item.current;
    const video = media.current;
    if (
      !active ||
      !target ||
      !video ||
      typeof IntersectionObserver === 'undefined'
    )
      return;

    let visible = false;
    function syncPlayback() {
      if (visible && !document.hidden && !pausedByUser.current) {
        void video?.play().catch(() => setPlaying(false));
      } else {
        video?.pause();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        visible = entry.intersectionRatio >= 0.65;
        if (!visible) pausedByUser.current = false;
        syncPlayback();
      },
      { threshold: 0.65 },
    );

    observer.observe(target);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [active, mediaFailed, source]);

  function togglePlayback() {
    const video = media.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (pausedByUser.current) video.pause();
    else void video.play().catch(() => setPlaying(false));
  }

  function open(action: PostAction, event: MouseEvent<HTMLButtonElement>) {
    onOpen(action, post, event.currentTarget);
  }

  return (
    <article
      ref={item}
      id={post.id}
      className={styles.post}
      aria-label={`Publicação de ${post.creator.name}`}
    >
      {source && !mediaFailed ? (
        <video
          ref={media}
          className={styles.media}
          src={source}
          preload="metadata"
          muted={muted}
          playsInline
          aria-label={`Vídeo de ${post.creator.name}`}
          onPlay={() => {
            setPlaying(true);
            onWatched();
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setMediaFailed(true)}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            if (duration > 0) setProgress(currentTime / duration);
          }}
        />
      ) : null}
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.actions}>
        <IconButton
          emphasis="primary"
          icon={<Heart fill={liked ? 'currentColor' : 'none'} />}
          aria-label="Curtir"
          toggled={liked}
          onClick={onLike}
        />
        <IconButton
          emphasis="primary"
          icon={<MessageCircle />}
          aria-label="Comentários"
          onClick={(event) => open('comments', event)}
        />
        <IconButton
          emphasis="primary"
          icon={<Share2 />}
          aria-label="Compartilhar"
          onClick={onShare}
        />
        <IconButton
          emphasis="primary"
          icon={<Bookmark fill={saved ? 'currentColor' : 'none'} />}
          aria-label="Salvar"
          toggled={saved}
          onClick={onSave}
        />
        <IconButton
          emphasis="primary"
          icon={<Ellipsis />}
          aria-label="Opções do vídeo"
          onClick={(event) => open('options', event)}
        />
      </div>
      {source && !mediaFailed && (
        <div className={styles.playback}>
          <IconButton
            emphasis="primary"
            aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            icon={playing ? <Pause /> : <Play />}
            onClick={togglePlayback}
            size="lg"
          />
          <IconButton
            emphasis="primary"
            aria-label={muted ? 'Ativar som' : 'Silenciar vídeo'}
            icon={muted ? <VolumeX /> : <Volume2 />}
            onClick={() => setMuted(!muted)}
            size="sm"
          />
        </div>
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
        {(!source || mediaFailed) && (
          <Text variant="label-sm" tone="inherit">
            Vídeo indisponível.
          </Text>
        )}
        <Text variant="label-sm" tone="inherit">
          ♪ Som original · {post.creator.name}
        </Text>
      </div>
      {source && !mediaFailed && (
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

export function ApplicationFeed({
  scroller,
  feed,
  setFeed,
  captions,
  pauseReminders,
  setCaptions,
  visiblePosts,
  liked,
  saved,
  active,
  watched,
  onLike,
  onSave,
  onShare,
  onOpen,
  onWatched,
  onLeave,
  onContinue,
}: {
  scroller: RefObject<HTMLDivElement | null>;
  feed: FeedKind;
  setFeed: (feed: FeedKind) => void;
  captions: boolean;
  pauseReminders: boolean;
  setCaptions: (value: boolean) => void;
  visiblePosts: readonly Post[];
  liked: ReadonlySet<string>;
  saved: ReadonlySet<string>;
  active: boolean;
  watched: ReadonlySet<string>;
  onLike: (post: Post) => void;
  onSave: (post: Post) => void;
  onShare: (post: Post) => void;
  onOpen: FeedPostProps['onOpen'];
  onWatched: (post: Post) => void;
  onLeave: () => void;
  onContinue: () => void;
}) {
  const showBreak = pauseReminders && visiblePosts.length > 0;
  const reminder = useFeedBreak(scroller, active && showBreak);

  return (
    <div className={styles.feed}>
      <div
        className={styles.scroller}
        role="region"
        aria-label="Feed de vídeos curtos"
        tabIndex={0}
        ref={scroller}
      >
        {visiblePosts.map((post) => (
          <FeedPost
            key={post.id}
            post={post}
            liked={liked.has(post.id)}
            saved={saved.has(post.id)}
            captions={captions}
            active={active && !reminder.open}
            onLike={() => onLike(post)}
            onSave={() => onSave(post)}
            onShare={() => onShare(post)}
            onWatched={() => onWatched(post)}
            onOpen={onOpen}
          />
        ))}
        {showBreak ? (
          <div className={styles.breakEnd}>
            <Button
              ref={reminder.trigger}
              variant="surface"
              aria-haspopup="dialog"
              onClick={reminder.openDialog}
            >
              Ver resumo do bloco
            </Button>
          </div>
        ) : (
          <div className={styles.end}>
            <>
              <Text as="h2" variant="title-md">
                {visiblePosts.length
                  ? 'Fim do feed'
                  : 'Este feed está sem publicações.'}
              </Text>
              <Button
                variant="surface"
                onClick={
                  visiblePosts.length
                    ? onContinue
                    : () => setFeed('recommended')
                }
              >
                {visiblePosts.length ? 'Voltar ao início' : 'Ver recomendações'}
              </Button>
            </>
          </div>
        )}
      </div>
      {showBreak && (
        <BreakReminder
          presentation="dialog"
          open={reminder.open && active}
          onOpenChange={reminder.setOpen}
          watched={visiblePosts.filter((post) => watched.has(post.id)).length}
          total={visiblePosts.length}
          onLeave={() => reminder.afterClose(onLeave)}
          onContinue={() => reminder.afterClose(onContinue)}
          onCloseAutoFocus={reminder.onCloseAutoFocus}
        />
      )}
      <div className={styles.filters}>
        <div
          role="group"
          aria-label="Escolha do feed"
          className={styles.filterChips}
        >
          <Chip
            type="filter"
            pressed={feed === 'following'}
            onPressedChange={() => setFeed('following')}
          >
            Seguindo
          </Chip>
          <Chip
            type="filter"
            pressed={feed === 'recommended'}
            onPressedChange={() => setFeed('recommended')}
          >
            Para você
          </Chip>
        </div>
        <IconButton
          emphasis="primary"
          size="sm"
          aria-label="Descrição sobre o vídeo"
          icon={<Captions />}
          toggled={captions}
          onClick={() => setCaptions(!captions)}
        />
      </div>
    </div>
  );
}
