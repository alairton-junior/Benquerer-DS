import { Avatar, IconButton, Text } from 'benquerer-ds';
import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { asset } from '../../../../assets/asset-url';
import { VideoActions } from '../../../../components/video-actions/video-actions';
import type { Post } from '../../../../data/demo-posts';
import styles from './feed-preview.module.css';

export function FeedPreviewPost({ post }: { post: Post }) {
  const { caption, cover, creator, id, video } = post;
  const media = useRef<HTMLVideoElement>(null);
  const manualPlayback = useRef<boolean>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const element = media.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;

    function syncPlayback() {
      const shouldPlay = manualPlayback.current ?? !reducedMotion.matches;
      if (inView && !document.hidden && shouldPlay) {
        void element?.play().catch(() => setPlaying(false));
      } else {
        element?.pause();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        inView = entry.intersectionRatio >= 0.6;
        syncPlayback();
      },
      { threshold: 0.6 },
    );

    observer.observe(element);
    document.addEventListener('visibilitychange', syncPlayback);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      reducedMotion.removeEventListener('change', syncPlayback);
      element.pause();
    };
  }, []);

  function togglePlayback() {
    const element = media.current;
    if (!element) return;

    manualPlayback.current = element.paused;
    if (element.paused) {
      void element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  }

  function toggleSound() {
    const element = media.current;
    if (!element) return;

    element.muted = !element.muted;
    setMuted(element.muted);
  }

  async function sharePost() {
    setFeedback('');
    const url = new URL('./aplicacao.html', window.location.href);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.href);
      setFeedback('Link copiado.');
    } catch {
      setFeedback('Não foi possível copiar o link.');
    }
  }

  return (
    <article className={styles.post} aria-label={caption}>
      <video
        ref={media}
        className={styles.media}
        src={asset(video)}
        poster={asset(cover)}
        muted={muted}
        playsInline
        loop
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      <button
        className={styles.playback}
        type="button"
        aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
        onClick={togglePlayback}
      />
      <IconButton
        className={styles.sound}
        emphasis="onMedia"
        size="sm"
        icon={muted ? <VolumeX /> : <Volume2 />}
        aria-label={muted ? 'Ativar som' : 'Silenciar vídeo'}
        onClick={toggleSound}
      />
      <VideoActions
        className={styles.actions}
        size="sm"
        actions={{
          liked,
          saved,
          onLike: () => setLiked((value) => !value),
          onSave: () => setSaved((value) => !value),
          onShare: () => void sharePost(),
        }}
      />
      <div className={styles.postDetails}>
        <div className={styles.author}>
          <Avatar
            name={creator.name}
            initials={creator.initials}
            src={asset(creator.avatar)}
            size="sm"
            aria-hidden="true"
          />
          <Text as="span" variant="label-lg" tone="inherit">
            {creator.name}
          </Text>
        </div>
        <Text variant="body-sm" tone="inherit">
          {caption}
        </Text>
        <div className={styles.feedback} role="status">
          {feedback && (
            <Text as="span" variant="body-sm" tone="inherit">
              {feedback}
            </Text>
          )}
        </div>
      </div>
    </article>
  );
}
