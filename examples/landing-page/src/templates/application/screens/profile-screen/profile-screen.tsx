import { Button, Chip, IconButton } from 'benquerer-ds';
import { ShieldCheck } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { Post } from '../../../../data/demo-posts';
import { ProfileSummary } from '../../components/profile-layout/profile-summary';
import { ProfileVideos } from '../../components/profile-layout/profile-videos';
import styles from '../../components/profile-layout/profile-layout.module.css';
import { ScreenHeader } from '../../components/screen-header';
import screenLayout from '../../screen-layout.module.css';

export function ProfileScreen({
  profile,
  publishedPosts,
  onOpenPost,
  showSaved,
  savedPosts,
  onPrivacy,
  onEdit,
  onShare,
  onShowSaved,
}: {
  profile: Post['creator'];
  publishedPosts: readonly Post[];
  onOpenPost: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
  showSaved: boolean;
  savedPosts: readonly Post[];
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
        <ProfileSummary profile={profile} />
        <div className={styles.actions}>
          <Button onClick={onEdit}>Editar perfil</Button>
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
        <ProfileVideos
          posts={showSaved ? savedPosts : publishedPosts}
          onOpenPost={onOpenPost}
          empty={
            showSaved
              ? 'Você ainda não salvou vídeos disponíveis.'
              : 'Você ainda não publicou vídeos.'
          }
        />
      </div>
    </section>
  );
}
