import { useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';

export function useFeedPlayback(source: string | undefined, active: boolean) {
  const item = useRef<HTMLElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);
  const [mediaFailed, setMediaFailed] = useState(false);

  function play(video: HTMLVideoElement) {
    void video.play().catch(() => {
      if (video.paused) setPlaying(false);
    });
  }

  useEffect(() => {
    const target = item.current;
    const video = media.current;
    if (!active || !source || mediaFailed || !target || !video) return;
    if (typeof IntersectionObserver === 'undefined') return;

    let visible = false;
    function syncPlayback() {
      if (!video) return;
      if (visible && !document.hidden && !pausedByUser.current) {
        play(video);
      } else {
        video.pause();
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
    else play(video);
  }

  const update = {
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => setPlaying(false),
    onError: () => setMediaFailed(true),
    onTimeUpdate: ({ currentTarget }: SyntheticEvent<HTMLVideoElement>) => {
      const { currentTime, duration } = currentTarget;
      if (duration > 0) setProgress(currentTime / duration);
    },
  };

  return {
    item,
    media,
    playing,
    progress,
    mediaFailed,
    update,
    togglePlayback,
  };
}
