import { Avatar, Button, Chip, IconButton, Text } from 'benquerer-ds';
import { ShieldCheck } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import { ScreenHeader } from '../../components/screen-header';
import styles from './profile-screen.module.css';
import screenLayout from '../../screen-layout.module.css';

export function ProfileScreen({
  profile,
  publishedPosts,
  onOpenPost,
  showSaved,
  savedCards,
  onPrivacy,
  onEdit,
  onShare,
  onShowSaved,
}: {
  profile: Post['creator'];
  publishedPosts: readonly Post[];
  onOpenPost: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
  showSaved: boolean;
  savedCards: ReactNode;
  onPrivacy: () => void;
  onEdit: () => void;
  onShare: () => void;
  onShowSaved: (value: boolean) => void;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader
        title="Perfil"
        action={
          <IconButton
            emphasis="tertiary"
            aria-label="Privacidade e segurança"
            icon={<ShieldCheck />}
            onClick={onPrivacy}
          />
        }
      />
      <div className={styles.profile}>
        <div className={styles.profileIntro}>
          <Avatar
            size="xl"
            name={profile.name}
            initials={profile.initials}
            src={asset(profile.avatar)}
          />
          <Text as="h2" variant="title-md">
            {profile.name}
          </Text>
        </div>
        <div className={styles.profileActions}>
          <Button variant="outline" color="neutral" onClick={onEdit}>
            Editar perfil
          </Button>
          <Button variant="outline" color="neutral" onClick={onShare}>
            Compartilhar
          </Button>
        </div>
        <div
          className={screenLayout.profileTabs}
          role="group"
          aria-label="Coleções do perfil"
        >
          <Chip
            type="filter"
            pressed={!showSaved}
            onPressedChange={() => onShowSaved(false)}
          >
            Meus vídeos
          </Chip>
          <Chip
            type="filter"
            pressed={showSaved}
            onPressedChange={() => onShowSaved(true)}
          >
            Salvos
          </Chip>
        </div>
        {showSaved ? (
          savedCards
        ) : (
          <>
            <Text variant="body-sm" tone="secondary">
              {publishedPosts.length}{' '}
              {publishedPosts.length === 1
                ? 'vídeo publicado'
                : 'vídeos publicados'}
            </Text>
            <div className={styles.profileGrid}>
              {publishedPosts.map((post) => (
                <a
                  key={post.id}
                  href={`#${post.id}`}
                  className={styles.publishedVideo}
                  aria-label={post.caption}
                  onClick={(event) => onOpenPost(event, post)}
                >
                  <video
                    src={asset(post.video)}
                    preload="metadata"
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    aria-hidden="true"
                  />
                  <Text
                    as="span"
                    variant="label-sm"
                    tone="inherit"
                    className={styles.duration}
                  >
                    {post.duration}
                  </Text>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
