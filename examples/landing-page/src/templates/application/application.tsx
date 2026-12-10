import { Toast, ToastProvider } from 'benquerer-ds';
import { useState } from 'react';
import { ApplicationNavigation } from '../../components/application-navigation/application-navigation';
import { ApplicationDialogs } from './components/application-dialogs/application-dialogs';
import { useTheme } from '../../hooks/use-theme';
import { asset } from '../../assets/asset-url';
import { OnboardingScreen } from './screens/onboarding-screen/onboarding-screen';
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
import type { ProtectionAction } from 'benquerer-ds';
import type { Post } from '../../data/demo-posts';
import type {
  FeedKind,
  PostAction,
} from './screens/feed-screen/application-feed';
import {
  ApplicationAbout,
  ApplicationHeader,
} from './components/application-chrome/application-chrome';
import { useAccountProtection } from './hooks/use-account-protection';
import { useApplicationActivity } from './hooks/use-application-activity';
import { useApplicationComments } from './hooks/use-application-comments';
import { useApplicationNavigation } from './hooks/use-application-navigation';
import { usePostCollections } from './hooks/use-post-collections';
import styles from './application.module.css';

export function Application() {
  const { theme, toggleTheme } = useTheme();
  const { activity, notice, recordActivity, notify, clearNotice } =
    useApplicationActivity();
  const nav = useApplicationNavigation(
    window.location.hash.slice(1),
    clearNotice,
  );
  const { screen, overlay, goTo, closeOverlay } = nav;
  const protection = useAccountProtection();
  const {
    block: blocked,
    mute: mutedAccounts,
    restrict: restricted,
  } = protection.accounts;
  const collection = usePostCollections(
    window.location.hash.slice(1),
    blocked,
    mutedAccounts,
  );
  const { profile, selected } = collection;
  const comments = useApplicationComments();
  const [captions, setCaptions] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ExploreCategory>('all');
  const [draft, setDraft] = useState('');
  const [drafts, setDrafts] = useState<string[]>([]);
  const [editedName, setEditedName] = useState(profile.name);
  const [showSaved, setShowSaved] = useState(false);

  function chooseFeed(next: FeedKind) {
    collection.setFeed(next);
    nav.scroller.current?.scrollTo({ top: 0 });
  }

  function openFromPost(action: PostAction, post: Post, trigger: HTMLElement) {
    collection.selectPost(post.id);
    if (action === 'profile') {
      nav.showCreator(trigger);
      return;
    }
    if (action === 'comments') {
      trigger.closest('article')?.scrollIntoView({ block: 'start' });
    }
    nav.openOverlay(action === 'comments' ? 'comments' : 'video', trigger);
  }

  function savePost(post: Post) {
    const wasSaved = collection.saved.has(post.id);
    collection.toggleSave(post.id);
    notify(wasSaved ? 'Vídeo removido dos salvos.' : 'Vídeo salvo.', () =>
      collection.toggleSave(post.id),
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
    protection.setAction(action);
    nav.setOverlay('protection');
  }

  function applyProtection(action: ProtectionAction) {
    const { id: author } = selected.creator;
    const wasProtected = protection.accounts[action].has(author);
    protection.updateAccount(action, author, true);
    if (screen === 'creator' && action !== 'restrict') goTo('feed', false);
    notify(
      {
        block: 'Conta bloqueada.',
        mute: 'Conta silenciada.',
        restrict: 'Conta restringida.',
      }[action],
      wasProtected
        ? undefined
        : () => protection.updateAccount(action, author, false),
    );
  }

  function removeProtection(action: ProtectionAction, author: string) {
    protection.updateAccount(action, author, false);
    notify(
      {
        block: 'Conta desbloqueada.',
        mute: 'Conta reativada.',
        restrict: 'Restrição removida.',
      }[action],
    );
  }

  function hidePost() {
    collection.setPostHidden(selected.id, true);
    closeOverlay(false);
    notify('Publicação removida deste feed.', () =>
      collection.setPostHidden(selected.id, false),
    );
  }

  function reportPost() {
    collection.setPostHidden(selected.id, true);
    closeOverlay(false);
    notify('Denúncia registrada na demonstração.');
  }

  function openPost(event: MouseEvent<HTMLAnchorElement>, post: Post) {
    chooseFeed('recommended');
    nav.showPost(event, post);
  }

  const activeTab =
    screen === 'creator' || screen === 'privacy' || screen === 'edit'
      ? 'profile'
      : screen;
  const showNavigation = screen !== 'onboarding';

  return (
    <div className={styles.page} data-benquerer-theme={theme}>
      <ApplicationAbout />
      <div
        ref={nav.setShell}
        className={styles.shell}
        data-comments={overlay === 'comments' || undefined}
      >
        <ApplicationHeader theme={theme} onToggleTheme={toggleTheme} />
        <main
          className={styles.main}
          ref={nav.main}
          tabIndex={-1}
          aria-label="Demonstração do Benquerer"
        >
          <ToastProvider duration={6000}>
            <div className={styles.feedSlot} hidden={screen !== 'feed'}>
              <ApplicationFeed
                scroller={nav.scroller}
                feed={collection.feed}
                setFeed={chooseFeed}
                captions={captions}
                visiblePosts={collection.feedPosts}
                liked={collection.liked}
                saved={collection.saved}
                commentsOpen={overlay === 'comments'}
                onExplore={() => {
                  setSearch('');
                  setCategory('all');
                  goTo('explore');
                }}
                active={
                  screen === 'feed' && (!overlay || overlay === 'comments')
                }
                onLike={(post) => collection.toggleLike(post.id)}
                onSave={savePost}
                onShare={(post) => void sharePost(post)}
                onOpen={openFromPost}
              />
            </div>
            {screen === 'onboarding' && (
              <OnboardingScreen onFinish={() => goTo('feed')} />
            )}
            {overlay === 'comments' && nav.shell && (
              <ApplicationComments
                key={selected.id}
                container={nav.shell}
                postId={selected.id}
                added={comments.entries[selected.id] ?? []}
                author={profile.name}
                liked={comments.liked[selected.id]}
                onLike={(id) => comments.toggleLike(selected.id, id)}
                onClose={() => closeOverlay(false)}
                onPublish={(comment) => {
                  comments.publish(selected.id, comment);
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
                posts={collection.explorePosts}
                onOpenPost={openPost}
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
                following={collection.following}
                onBack={nav.returnFromCreator}
                onOptions={(event) =>
                  nav.openOverlay('profile', event.currentTarget)
                }
                onFollow={() => {
                  collection.toggleFollow(selected.creator.id);
                  notify(
                    collection.following
                      ? 'Você deixou de seguir esta conta.'
                      : 'Agora você segue esta conta.',
                  );
                }}
                posts={collection.creatorPosts}
                onOpenPost={openPost}
              />
            )}
            {screen === 'profile' && (
              <ProfileScreen
                profile={profile}
                publishedPosts={collection.publishedPosts}
                onOpenPost={openPost}
                showSaved={showSaved}
                savedPosts={collection.savedPosts}
                onPrivacy={() => goTo('privacy')}
                onEdit={() => {
                  setEditedName(profile.name);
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
                  collection.setProfileName(name);
                  goTo('profile');
                  notify('Perfil atualizado.');
                }}
              />
            )}
            {screen === 'privacy' && (
              <PrivacyScreen
                preferences={protection.preferences}
                blocked={blocked}
                mutedAccounts={mutedAccounts}
                restricted={restricted}
                onBack={() => goTo('profile')}
                onSave={(preferences) => {
                  protection.setPreferences(preferences);
                  goTo('profile');
                  notify('Preferências salvas.');
                }}
                onData={(event) => nav.openOverlay('data', event.currentTarget)}
                onUnblock={(id) => removeProtection('block', id)}
                onUnmute={(id) => removeProtection('mute', id)}
                onUnrestrict={(id) => removeProtection('restrict', id)}
              />
            )}
            {notice && (
              <Toast
                key={notice.text}
                type="success"
                open
                duration={notice.undo ? 12000 : 6000}
                onOpenChange={(open) => {
                  if (!open) clearNotice();
                }}
                action={
                  notice.undo
                    ? {
                        label: 'Desfazer',
                        altText: 'Desfazer a última ação',
                        onClick: notice.undo,
                      }
                    : undefined
                }
              >
                {notice.text}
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
          protection={protection.action}
          saved={collection.saved.has(selected.id)}
          captions={captions}
          closeOverlay={closeOverlay}
          setOverlay={nav.setOverlay}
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
            collection.disablePersonalization();
            chooseFeed('recommended');
            notify('Feed sem personalização ativado.');
          }}
          onReport={reportPost}
        />
      </div>
    </div>
  );
}
