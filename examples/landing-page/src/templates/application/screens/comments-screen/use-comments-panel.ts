import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

export function useCommentsPanel(container: HTMLElement, onClose: () => void) {
  const [panel, panelRef] = useState<HTMLDivElement | null>(null);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const gesture = useRef<{ id: number; start: number } | null>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport || !panel) return;

    const resizePanel = () => {
      const bottom = container.getBoundingClientRect().bottom;
      const inset = Math.max(0, bottom - viewport.offsetTop - viewport.height);
      panel.style.setProperty('--comments-viewport-inset', `${inset}px`);
    };
    resizePanel();
    viewport.addEventListener('resize', resizePanel);
    viewport.addEventListener('scroll', resizePanel);
    return () => {
      viewport.removeEventListener('resize', resizePanel);
      viewport.removeEventListener('scroll', resizePanel);
    };
  }, [container, panel]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, start: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragOffset(0);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    setDragOffset(Math.max(0, event.clientY - gesture.current.start));
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    const distance = event.clientY - gesture.current.start;
    gesture.current = null;
    setDragOffset(null);
    if (event.type === 'pointerup' && distance >= 80) onClose();
  }

  return {
    panelRef,
    dragOffset,
    dragHandlers: {
      onPointerDown: startDrag,
      onPointerMove: moveDrag,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onLostPointerCapture: finishDrag,
    },
  };
}
