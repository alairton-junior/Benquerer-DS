import { IconButton, Text, Toast, ToastProvider } from 'benquerer-ds';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ApplicationNavigation } from './components/application-navigation/application-navigation';
import type { Tab } from './components/application-navigation/application-navigation';
import { ApplicationDialogs } from './components/application-dialogs/application-dialogs';
import type { Overlay } from './components/application-dialogs/application-dialogs';
import { PostCards } from './components/post-cards/post-cards';
import { useTheme } from '../../hooks/use-theme';
import { asset } from '../../assets/asset-url';
import { isabelleHandbold, posts } from '../../data/demo-posts';
import {
  OnboardingScreen,
  introduction,
} from './screens/onboarding-screen/onboarding-screen';
import { PauseScreen } from './screens/paused-screen/paused-screen';
import { ExploreScreen } from './screens/explore-screen/explore-screen';
import { CreateScreen } from './screens/create-screen/create-screen';
import { NoticesScreen } from './screens/notices-screen/notices-screen';
import { CreatorScreen } from './screens/creator-screen/creator-screen';
import { ProfileScreen } from './screens/profile-screen/profile-screen';
import { EditProfileScreen } from './screens/edit-screen/edit-screen';
import { PrivacyScreen } from './screens/privacy-screen/privacy-screen';
import { ApplicationFeed } from './screens/feed-screen/application-feed';
import { ApplicationComments } from './screens/comments-screen/application-comments';
import type { MouseEvent } from 'react';
import type { PrivacyPreferences } from './screens/privacy-screen/privacy-screen';
import type { ProtectionAction } from 'benquerer-ds';
import type { Post } from '../../data/demo-posts';
import type {
  FeedKind,
  PostAction,
} from './screens/feed-screen/application-feed';
import type { LocalComment } from './screens/comments-screen/application-comments';
import styles from './application.module.css';

type Screen =
  Tab | 'onboarding' | 'comments' | 'creator' | 'privacy' | 'paused' | 'edit';
function changeSet<T>(source: ReadonlySet<T>, item: T) {
  const next = new Set(source);
  if (!next.delete(item)) next.add(item);
  return next;
}

export function Application() {
  const { theme, toggleTheme } = useTheme();
  const hash = window.location.hash.slice(1);
  const [screen, setScreen] = useState<Screen>(
    hash === 'perfil'
      ? 'profile'
      : hash.startsWith('perfil-')
        ? 'creator'
        : hash
          ? 'feed'
          : 'onboarding',
  );
  const [step, setStep] = useState(0);
  const [feed, setFeed] = useState<FeedKind>('recommended');
  const [captions, setCaptions] = useState(false);
  const [personalized, setPersonalized] = useState(true);
  const [selectedPostId, setSelectedPostId] = useState(
    posts.find((post) => post.id === hash)?.id ?? posts[0].id,
  );
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [protection, setProtection] = useState<ProtectionAction>('block');
  const [blocked, setBlocked] = useState<ReadonlySet<string>>(new Set());
  const [mutedAccounts, setMutedAccounts] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [restricted, setRestricted] = useState<ReadonlySet<string>>(new Set());
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());
  const [followed, setFollowed] = useState<ReadonlySet<string>>(
    new Set([isabelleHandbold.id]),
  );
  const [watched, setWatched] = useState<ReadonlySet<string>>(new Set());
  const [commentEntries, setCommentEntries] = useState<
    Record<string, LocalComment[]>
  >({});
  const [activity, setActivity] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [profileName, setProfileName] = useState(isabelleHandbold.name);
  const [editedName, setEditedName] = useState(isabelleHandbold.name);
  const [showSaved, setShowSaved] = useState(false);
  const [privacy, setPrivacy] = useState<PrivacyPreferences>({
    approvedComments: true,
    pauseReminders: true,
    quietAtNight: true,
  });
  const [drafts, setDrafts] = useState<string[]>([]);
  const [undo, setUndo] = useState<(() => void) | null>(null);
  const [returnScreen, setReturnScreen] = useState<Screen>('feed');
  const scroller = useRef<HTMLDivElement>(null);
  const dialogTrigger = useRef<HTMLElement | null>(null);
  const viewTrigger = useRef<HTMLElement | null>(null);
  const main = useRef<HTMLElement>(null);
  const profile = { ...isabelleHandbold, name: profileName };
  const publishedPosts = posts.map((post) => ({ ...post, creator: profile }));
  const selected =
    publishedPosts.find((post) => post.id === selectedPostId) ??
    publishedPosts[0];
  const visiblePosts = publishedPosts.filter(
    (post) =>
      !blocked.has(post.creator.id) &&
      !mutedAccounts.has(post.creator.id) &&
      !hidden.has(post.id) &&
      (feed !== 'following' || followed.has(post.creator.id)),
  );
  if (!personalized && feed === 'recommended') visiblePosts.reverse();

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'nearest' });
  }, []);

  function notify(text: string, revert?: () => void) {
    setMessage(text);
    setUndo(() => revert ?? null);
    setActivity((events) => [text, ...events].slice(0, 20));
  }

  function goTo(next: Screen, focus = true) {
    setScreen(next);
    setMessage('');
    setUndo(null);
    if (focus) requestAnimationFrame(() => main.current?.focus());
  }

  function chooseFeed(next: FeedKind) {
    setFeed(next);
    scroller.current?.scrollTo({ top: 0 });
  }

  function closeOverlay(open: boolean) {
    if (open) return;
    setOverlay(null);
    requestAnimationFrame(() => {
      if (dialogTrigger.current?.isConnected) dialogTrigger.current.focus();
      else main.current?.focus();
    });
  }

  function openFromPost(action: PostAction, post: Post, trigger: HTMLElement) {
    setSelectedPostId(post.id);
    if (action === 'comments' || action === 'profile') {
      viewTrigger.current = trigger;
      setReturnScreen('feed');
      goTo(
        action === 'profile' ? 'creator' : 'comments',
        action !== 'comments',
      );
    } else {
      dialogTrigger.current = trigger;
      setOverlay('video');
    }
  }

  function returnFromPost() {
    goTo(returnScreen, false);
    requestAnimationFrame(() => {
      if (viewTrigger.current?.isConnected) viewTrigger.current.focus();
      else main.current?.focus();
    });
  }

  function savePost(post: Post) {
    const wasSaved = saved.has(post.id);
    setSaved((current) => changeSet(current, post.id));
    notify(wasSaved ? 'Vídeo removido dos salvos.' : 'Vídeo salvo.', () =>
      setSaved((current) => changeSet(current, post.id)),
    );
  }

  async function share(hash: string, destination: string) {
    const url = new URL(window.location.href);
    url.hash = hash;
    try {
      await navigator.clipboard.writeText(url.href);
      notify(`Link ${destination} copiado.`);
    } catch {
      window.history.replaceState(window.history.state, '', url);
      notify(`Link ${destination} disponível na barra de endereços.`);
    }
  }

  function sharePost(post: Post) {
    return share(post.id, 'da publicação');
  }

  function startProtection(action: ProtectionAction) {
    setProtection(action);
    setOverlay('protection');
  }

  function applyProtection(action: ProtectionAction) {
    const { id: author } = selected.creator;
    const set = {
      block: setBlocked,
      mute: setMutedAccounts,
      restrict: setRestricted,
    }[action];
    set((items) => new Set(items).add(author));
    if (screen === 'creator' && action !== 'restrict') goTo('feed', false);
    notify(
      {
        block: 'Conta bloqueada.',
        mute: 'Conta silenciada.',
        restrict: 'Conta restringida.',
      }[action],
      () => set((items) => changeSet(items, author)),
    );
  }

  function hidePost() {
    const { id } = selected;
    setHidden((items) => new Set(items).add(id));
    closeOverlay(false);
    notify('Publicação removida deste feed.', () =>
      setHidden((items) => changeSet(items, id)),
    );
  }

  function savePrivacy(preferences: PrivacyPreferences) {
    setPrivacy(preferences);
    goTo('profile');
    notify('Preferências salvas.');
  }

  function openPost(event: MouseEvent<HTMLAnchorElement>, post: Post) {
    event.preventDefault();
    window.history.replaceState(
      window.history.state,
      '',
      event.currentTarget.href,
    );
    chooseFeed('recommended');
    goTo('feed');
    requestAnimationFrame(() =>
      document.getElementById(post.id)?.scrollIntoView({ block: 'nearest' }),
    );
  }

  const activeTab =
    screen === 'creator' || screen === 'privacy' || screen === 'edit'
      ? 'profile'
      : screen === 'comments' || screen === 'paused'
        ? 'feed'
        : screen;
  const showNavigation = screen !== 'onboarding' && screen !== 'comments';

  return (
    <div className={styles.page} data-benquerer-theme={theme}>
      <div className={styles.shell}>
        <header className={styles.utility}>
          <a href={`./?theme=${theme}`} className={styles.landingLink}>
            <ArrowLeft aria-hidden="true" /> Benquerer
          </a>
          <IconButton
            emphasis="primary"
            size="sm"
            aria-label="Modo escuro"
            toggled={theme === 'dark'}
            icon={theme === 'dark' ? <Sun /> : <Moon />}
            onClick={toggleTheme}
          />
        </header>
        <main
          className={styles.main}
          ref={main}
          tabIndex={-1}
          aria-label="Demonstração do Benquerer"
        >
          <ToastProvider duration={6000}>
            <div className={styles.feedSlot} hidden={screen !== 'feed'}>
              <ApplicationFeed
                scroller={scroller}
                feed={feed}
                setFeed={chooseFeed}
                captions={captions}
                setCaptions={setCaptions}
                visiblePosts={visiblePosts}
                liked={liked}
                saved={saved}
                active={screen === 'feed' && !overlay}
                watched={watched}
                onLike={(post) =>
                  setLiked((items) => changeSet(items, post.id))
                }
                onSave={savePost}
                onShare={(post) => void sharePost(post)}
                onOpen={openFromPost}
                onWatched={(post) =>
                  setWatched((items) => new Set(items).add(post.id))
                }
                onLeave={() => goTo('paused')}
                onContinue={() => {
                  scroller.current?.scrollTo({ top: 0 });
                  scroller.current?.focus();
                }}
                pauseReminders={privacy.pauseReminders}
              />
            </div>
            {screen === 'onboarding' && (
              <OnboardingScreen
                step={step}
                onSkip={() => goTo('feed')}
                onNext={() =>
                  step + 1 === introduction.length
                    ? goTo('feed')
                    : setStep(step + 1)
                }
              />
            )}
            {screen === 'comments' && (
              <ApplicationComments
                key={selected.id}
                post={selected}
                added={commentEntries[selected.id] ?? []}
                approvedOnly
                author={profileName}
                onClose={returnFromPost}
                onPublish={(comment) => {
                  setCommentEntries((entries) => ({
                    ...entries,
                    [selected.id]: [...(entries[selected.id] ?? []), comment],
                  }));
                  notify('Comentário publicado.');
                }}
              />
            )}
            {screen === 'paused' && (
              <PauseScreen
                onContinue={() => {
                  goTo('feed');
                  scroller.current?.scrollTo({ top: 0 });
                }}
              />
            )}
            {screen === 'explore' && (
              <ExploreScreen
                search={search}
                onSearch={setSearch}
                cards={
                  <PostCards
                    posts={publishedPosts.filter(
                      (post) =>
                        !blocked.has(post.creator.id) &&
                        !mutedAccounts.has(post.creator.id) &&
                        !hidden.has(post.id) &&
                        `${post.creator.name} ${post.caption}`
                          .toLocaleLowerCase('pt-BR')
                          .includes(search.trim().toLocaleLowerCase('pt-BR')),
                    )}
                    onSelect={openPost}
                  />
                }
              />
            )}
            {screen === 'create' && (
              <CreateScreen
                draft={draft}
                drafts={drafts}
                onDraft={setDraft}
                onSave={(value) => {
                  setDrafts((items) => [value, ...items]);
                  setDraft('');
                  notify('Rascunho salvo.');
                }}
              />
            )}
            {screen === 'notices' && <NoticesScreen activity={activity} />}
            {screen === 'creator' && (
              <CreatorScreen
                post={selected}
                following={followed.has(selected.creator.id)}
                onBack={returnFromPost}
                onOptions={(event) => {
                  dialogTrigger.current = event.currentTarget;
                  setOverlay('profile');
                }}
                onFollow={() => {
                  setFollowed((items) => changeSet(items, selected.creator.id));
                  notify(
                    followed.has(selected.creator.id)
                      ? 'Você deixou de seguir esta conta.'
                      : 'Agora você segue esta conta.',
                  );
                }}
                cards={
                  <PostCards
                    posts={publishedPosts.filter(
                      (post) =>
                        post.creator.id === selected.creator.id &&
                        !hidden.has(post.id),
                    )}
                    onSelect={openPost}
                  />
                }
              />
            )}
            {screen === 'profile' && (
              <ProfileScreen
                profile={profile}
                publishedPosts={publishedPosts}
                onOpenPost={openPost}
                showSaved={showSaved}
                savedCards={
                  <PostCards
                    posts={publishedPosts.filter(
                      (post) =>
                        saved.has(post.id) &&
                        !blocked.has(post.creator.id) &&
                        !mutedAccounts.has(post.creator.id),
                    )}
                    onSelect={openPost}
                    empty={
                      <Text tone="secondary">
                        Você ainda não salvou vídeos disponíveis.
                      </Text>
                    }
                  />
                }
                onPrivacy={() => goTo('privacy')}
                onEdit={() => {
                  setEditedName(profileName);
                  goTo('edit');
                }}
                onShare={() => void share('perfil', 'do perfil')}
                onShowSaved={setShowSaved}
              />
            )}
            {screen === 'edit' && (
              <EditProfileScreen
                name={editedName}
                avatar={asset(profile.avatar)}
                onName={setEditedName}
                onBack={() => goTo('profile')}
                onSave={(name) => {
                  setProfileName(name);
                  goTo('profile');
                  notify('Perfil atualizado.');
                }}
              />
            )}
            {screen === 'privacy' && (
              <PrivacyScreen
                preferences={privacy}
                blocked={blocked}
                mutedAccounts={mutedAccounts}
                restricted={restricted}
                onBack={() => goTo('profile')}
                onSave={savePrivacy}
                onData={(event) => {
                  dialogTrigger.current = event.currentTarget;
                  setOverlay('data');
                }}
                onUnblock={(author) => {
                  setBlocked((items) => changeSet(items, author));
                  notify('Conta desbloqueada.');
                }}
                onUnmute={(author) => {
                  setMutedAccounts((items) => changeSet(items, author));
                  notify('Conta reativada.');
                }}
                onUnrestrict={(author) => {
                  setRestricted((items) => changeSet(items, author));
                  notify('Restrição removida.');
                }}
              />
            )}
            {message && (
              <Toast
                key={message}
                type="success"
                open
                duration={undo ? 12000 : 6000}
                onOpenChange={(open) => {
                  if (!open) {
                    setMessage('');
                    setUndo(null);
                  }
                }}
                action={
                  undo
                    ? {
                        label: 'Desfazer',
                        altText: 'Desfazer a última ação',
                        onClick: undo,
                      }
                    : undefined
                }
              >
                {message}
              </Toast>
            )}
          </ToastProvider>
        </main>
        {showNavigation && (
          <ApplicationNavigation
            activeTab={activeTab}
            onSelect={(tab) => goTo(tab)}
          />
        )}

        <ApplicationDialogs
          overlay={overlay}
          author={selected.creator.name}
          protection={protection}
          saved={saved.has(selected.id)}
          captions={captions}
          closeOverlay={closeOverlay}
          setOverlay={setOverlay}
          startProtection={startProtection}
          applyProtection={applyProtection}
          hidePost={hidePost}
          onShareProfile={() =>
            void share(`perfil-${selected.creator.id}`, 'do perfil')
          }
          onSharePost={() => void sharePost(selected)}
          onSavePost={() => savePost(selected)}
          onToggleCaptions={() => setCaptions(!captions)}
          onUseUnpersonalizedFeed={() => {
            setPersonalized(false);
            chooseFeed('recommended');
            notify('Feed sem personalização ativado.');
          }}
          onReport={() => {
            hidePost();
            notify('Denúncia registrada na demonstração.');
          }}
        />
      </div>
    </div>
  );
}
