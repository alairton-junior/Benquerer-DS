import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export function useFeedBreak(
  scroller: RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const seenEnd = useRef(false);
  const restoreFocus = useRef(true);

  useEffect(() => {
    const root = scroller.current;
    const button = trigger.current;
    if (
      !enabled ||
      !root ||
      !button ||
      typeof IntersectionObserver === 'undefined'
    )
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const visible = entry.intersectionRatio >= 0.75;
        if (visible && !seenEnd.current) {
          restoreFocus.current = true;
          setOpen(true);
        }
        seenEnd.current = visible;
      },
      { root, threshold: 0.75 },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, [enabled, scroller]);

  useEffect(() => {
    if (open) {
      scroller.current
        ?.querySelectorAll('video')
        .forEach((video) => video.pause());
    }
  }, [open, scroller]);

  function openDialog() {
    restoreFocus.current = true;
    setOpen(true);
  }

  function afterClose(action: () => void) {
    restoreFocus.current = false;
    requestAnimationFrame(action);
  }

  function onCloseAutoFocus(event: Event) {
    event.preventDefault();
    if (restoreFocus.current) trigger.current?.focus({ preventScroll: true });
  }

  return { open, setOpen, trigger, openDialog, afterClose, onCloseAutoFocus };
}
