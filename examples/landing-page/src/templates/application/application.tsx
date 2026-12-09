import { IconButton, Logo, Text, Toast, ToastProvider } from 'benquerer-ds';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ApplicationNavigation } from '../../components/application-navigation/application-navigation';
import type { Tab } from '../../components/application-navigation/application-navigation';
import { ApplicationDialogs } from './components/application-dialogs/application-dialogs';
import type { Overlay } from './components/application-dialogs/application-dialogs';
import { PostCards } from './components/post-cards/post-cards';
import { useTheme } from '../../hooks/use-theme';
import { asset } from '../../assets/asset-url';
import { isabelleReinbold, posts } from '../../data/demo-posts';
import {
  OnboardingScreen,
  introduction,
} from './screens/onboarding-screen/onboarding-screen';
import { ExploreScreen } from './screens/explore-screen/explore-screen';
import type { ExploreCategory } from './screens/explore-screen/explore-screen';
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

type Screen = Tab | 'onboarding' | 'creator' | 'privacy' | 'edit';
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
  const [overlay, setOverlay] = useState<Overlay | 'comments'>(null);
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
    new Set([isabelleReinbold.id]),
  );
  const [commentEntries, setCommentEntries] = useState<
    Record<string, LocalComment[]>
  >({});
  const [likedComments, setLikedComments] = useState<
    Partial<Record<string, ReadonlySet<string>>>
  >({});
  const [activity, setActivity] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ExploreCategory>('all');
  const [draft, setDraft] = useState('');
  const [profileName, setProfileName] = useState(isabelleReinbold.name);
  const [editedName, setEditedName] = useState(isabelleReinbold.name);
  const [showSaved, setShowSaved] = useState(false);
  const [privacy, setPrivacy] = useState<PrivacyPreferences>({
    approvedComments: true,
    quietAtNight: true,
  });
  const [drafts, setDrafts] = useState<string[]>([]);
  const [undo, setUndo] = useState<(() => void) | null>(null);
  const [returnScreen, setReturnScreen] = useState<Screen>('feed');
  const scroller = useRef<HTMLDivElement>(null);
  const [shell, setShell] = useState<HTMLDivElement | null>(null);
  const dialogTrigger = useRef<HTMLElement | null>(null);
  const viewTrigger = useRef<HTMLElement | null>(null);
  const main = useRef<HTMLElement>(null);
  const profile = {
    ...isabelleReinbold,
    name: profileName,
    followers:
      isabelleReinbold.followers + Number(followed.has(isabelleReinbold.id)),
  };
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

  function recordActivity(text: string) {
    setActivity((events) => [text, ...events].slice(0, 20));
  }

  function notify(text: string, revert?: () => void) {
    setMessage(text);
    setUndo(() => revert ?? null);
    recordActivity(text);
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
    if (action === 'profile') {
      viewTrigger.current = trigger;
      setReturnScreen('feed');
      goTo('creator');
    } else {
      dialogTrigger.current = trigger;
      if (action === 'comments') {
        trigger.closest('article')?.scrollIntoView({ block: 'start' });
      }
      setOverlay(action === 'comments' ? 'comments' : 'video');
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
      : screen;
  const showNavigation = screen !== 'onboarding';

  return (
    <div className={styles.page} data-benquerer-theme={theme}>
      <aside className={styles.about} aria-label="Sobre a demonstração">
        <Logo size="md" decorative />
        <Text as="h1" variant="title-lg">
          Esta é uma demonstração do aplicativo Benquerer.
        </Text>
        <Text tone="secondary">
          Explore os vídeos e experimente os controles de privacidade e
          segurança.
        </Text>
      </aside>
      <div
        ref={setShell}
        className={styles.shell}
        data-comments={overlay === 'comments' || undefined}
      >
        <header className={styles.utility}>
          <a
            href={`./?theme=${theme}`}
            className={styles.landingLink}
            aria-label="Voltar para a landing page do Benquerer"
          >
            <ArrowLeft aria-hidden="true" />
            <Logo size="sm" decorative />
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
                visiblePosts={visiblePosts}
                liked={liked}
                saved={saved}
                commentsOpen={overlay === 'comments'}
                onExplore={() => {
                  setSearch('');
                  setCategory('all');
                  goTo('explore');
                }}
                active={
                  screen === 'feed' && (!overlay || overlay === 'comments')
                }
                onLike={(post) =>
                  setLiked((items) => changeSet(items, post.id))
                }
                onSave={savePost}
                onShare={(post) => void sharePost(post)}
                onOpen={openFromPost}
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
            {overlay === 'comments' && shell && (
              <ApplicationComments
                key={selected.id}
                container={shell}
                postId={selected.id}
                added={commentEntries[selected.id] ?? []}
                author={profileName}
                liked={likedComments[selected.id]}
                onLike={(id) => {
                  setLikedComments((current) => ({
                    ...current,
                    [selected.id]: changeSet(
                      current[selected.id] ?? new Set(),
                      id,
                    ),
                  }));
                }}
                onClose={() => closeOverlay(false)}
                onPublish={(comment) => {
                  setCommentEntries((entries) => ({
                    ...entries,
                    [selected.id]: [...(entries[selected.id] ?? []), comment],
                  }));
                  recordActivity('Comentário publicado.');
                }}
              />
            )}
            {screen === 'explore' && (
              <ExploreScreen
                search={search}
                onSearch={setSearch}
                category={category}
                onCategory={setCategory}
                cards={
                  <PostCards
                    posts={publishedPosts.filter(
                      (post) =>
                        !blocked.has(post.creator.id) &&
                        !mutedAccounts.has(post.creator.id) &&
                        !hidden.has(post.id) &&
                        (category === 'all' || post.category === category) &&
                        `${post.creator.name} ${post.caption}`
                          .toLocaleLowerCase('pt-BR')
                          .includes(search.trim().toLocaleLowerCase('pt-BR')),
                    )}
                    onSelect={openPost}
                    empty={
                      <Text tone="secondary">
                        Nenhuma publicação encontrada.
                      </Text>
                    }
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
                posts={publishedPosts.filter(
                  (post) =>
                    post.creator.id === selected.creator.id &&
                    !hidden.has(post.id),
                )}
                onOpenPost={openPost}
              />
            )}
            {screen === 'profile' && (
              <ProfileScreen
                profile={profile}
                publishedPosts={publishedPosts}
                onOpenPost={openPost}
                showSaved={showSaved}
                savedPosts={publishedPosts.filter(
                  (post) =>
                    saved.has(post.id) &&
                    !blocked.has(post.creator.id) &&
                    !mutedAccounts.has(post.creator.id),
                )}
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
          overlay={overlay === 'comments' ? null : overlay}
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
