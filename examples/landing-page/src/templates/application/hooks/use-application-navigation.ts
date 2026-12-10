import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Tab } from '../../../components/application-navigation/application-navigation';
import type { Post } from '../../../data/demo-posts';
import type { Overlay } from '../components/application-dialogs/application-dialogs';

export type Screen = Tab | 'onboarding' | 'creator' | 'privacy' | 'edit';
type ApplicationOverlay = Overlay | 'comments';

function initialScreen(hash: string): Screen {
  if (hash === 'perfil') return 'profile';
  if (hash.startsWith('perfil-')) return 'creator';
  return hash ? 'feed' : 'onboarding';
}

export function useApplicationNavigation(hash: string, onNavigate: () => void) {
  const [screen, setScreen] = useState(() => initialScreen(hash));
  const [overlay, setOverlay] = useState<ApplicationOverlay>(null);
  const [shell, setShell] = useState<HTMLDivElement | null>(null);
  const main = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const dialogTrigger = useRef<HTMLElement | null>(null);
  const creatorTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'nearest' });
  }, []);

  function restoreFocus(trigger: HTMLElement | null) {
    requestAnimationFrame(() => {
      if (trigger?.isConnected) trigger.focus();
      else main.current?.focus();
    });
  }

  function goTo(next: Screen, focus = true) {
    setScreen(next);
    onNavigate();
    if (focus) restoreFocus(null);
  }

  function openOverlay(next: ApplicationOverlay, trigger: HTMLElement) {
    dialogTrigger.current = trigger;
    setOverlay(next);
  }

  function closeOverlay(open: boolean) {
    if (open) return;
    setOverlay(null);
    restoreFocus(dialogTrigger.current);
  }

  function showCreator(trigger: HTMLElement) {
    creatorTrigger.current = trigger;
    goTo('creator');
  }

  function returnFromCreator() {
    goTo('feed', false);
    restoreFocus(creatorTrigger.current);
  }

  function showPost(event: MouseEvent<HTMLAnchorElement>, post: Post) {
    event.preventDefault();
    window.history.replaceState(
      window.history.state,
      '',
      event.currentTarget.href,
    );
    goTo('feed');
    requestAnimationFrame(() =>
      document.getElementById(post.id)?.scrollIntoView({ block: 'nearest' }),
    );
  }

  return {
    screen,
    main,
    overlay,
    shell,
    setShell,
    scroller,
    goTo,
    setOverlay,
    openOverlay,
    closeOverlay,
    showCreator,
    returnFromCreator,
    showPost,
  };
}
