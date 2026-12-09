import { Badge, Button, IconButton, Avatar } from 'benquerer-ds';
import { Ellipsis } from 'lucide-react';
import { ScreenHeader } from '../../components/screen-header';
import type { ReactNode, MouseEventHandler } from 'react';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import screenLayout from '../../screen-layout.module.css';

export function CreatorScreen({
  post,
  following,
  onBack,
  onOptions,
  onFollow,
  cards,
}: {
  post: Post;
  following: boolean;
  onBack: () => void;
  onOptions: MouseEventHandler<HTMLButtonElement>;
  onFollow: () => void;
  cards: ReactNode;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader
        title={post.creator.name}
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
      <div className={screenLayout.simple}>
        <Avatar
          size="xl"
          name={post.creator.name}
          initials={post.creator.initials}
          src={asset(post.creator.avatar)}
        />
        <Badge color="info">Contadores ocultos por escolha da pessoa</Badge>
        <Button
          variant={following ? 'surface' : 'solid'}
          aria-pressed={following}
          onClick={onFollow}
        >
          {following ? 'Seguindo' : 'Seguir'}
        </Button>
        {cards}
      </div>
    </section>
  );
}
