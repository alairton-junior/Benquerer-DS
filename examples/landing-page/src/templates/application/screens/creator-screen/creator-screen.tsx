import { Button, IconButton, Text } from 'benquerer-ds';
import { Ellipsis } from 'lucide-react';
import type { MouseEvent, MouseEventHandler } from 'react';
import { ProfileSummary } from '../../components/profile-layout/profile-summary';
import { ProfileVideos } from '../../components/profile-layout/profile-videos';
import styles from '../../components/profile-layout/profile-layout.module.css';
import { ScreenHeader } from '../../components/screen-header';
import type { Post } from '../../../../data/demo-posts';
import screenLayout from '../../screen-layout.module.css';

export function CreatorScreen({
  post,
  following,
  onBack,
  onOptions,
  onFollow,
  posts,
  onOpenPost,
}: {
  post: Post;
  following: boolean;
  onBack: () => void;
  onOptions: MouseEventHandler<HTMLButtonElement>;
  onFollow: () => void;
  posts: readonly Post[];
  onOpenPost: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader
        title="Perfil"
        onBack={onBack}
        action={
          <IconButton
            emphasis="tertiary"
            icon={<Ellipsis />}
            aria-label="Opções do perfil"
            onClick={onOptions}
          />
        }
      />
      <div className={styles.profile}>
        <ProfileSummary profile={post.creator} />
        <div className={styles.actions}>
          <Button
            variant={following ? 'surface' : 'solid'}
            aria-pressed={following}
            onClick={onFollow}
          >
            {following ? 'Seguindo' : 'Seguir'}
          </Button>
        </div>
        <section className={styles.collection}>
          <Text as="h2" variant="title-md">
            Vídeos
          </Text>
          <ProfileVideos
            posts={posts}
            onOpenPost={onOpenPost}
            empty="Nenhum vídeo disponível."
          />
        </section>
      </div>
    </section>
  );
}
