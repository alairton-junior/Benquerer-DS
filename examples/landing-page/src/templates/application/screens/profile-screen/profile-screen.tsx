import { Badge, Button, Chip, IconButton, Text, Avatar } from 'benquerer-ds';
import { CirclePlus, LockKeyhole, ShieldCheck } from 'lucide-react';
import { AssetImage } from '../../../../components/asset-image';
import { ScreenHeader } from '../../components/screen-header';
import type { ReactNode } from 'react';
import styles from './profile-screen.module.css';
import screenLayout from '../../screen-layout.module.css';

export function ProfileScreen({
  name,
  draftCount,
  showSaved,
  savedCards,
  onPrivacy,
  onEdit,
  onShare,
  onShowSaved,
  onCreate,
}: {
  name: string;
  draftCount: number;
  showSaved: boolean;
  savedCards: ReactNode;
  onPrivacy: () => void;
  onEdit: () => void;
  onShare: () => void;
  onShowSaved: (value: boolean) => void;
  onCreate: () => void;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader
        title="@lia.sol"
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
            name={name}
            initials={name
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0])
              .join('')}
          />
          <Text as="h2" variant="title-md">
            {name}
          </Text>
          <div className={styles.badges}>
            <Badge color="neutral">Perfil privado</Badge>
            <Badge color="warning">Conta supervisionada</Badge>
          </div>
        </div>
        <Text variant="body-sm" tone="secondary" className={styles.profileNote}>
          <LockKeyhole aria-hidden="true" /> Só você e seu responsável veem o
          selo de supervisão.
        </Text>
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
            <Text
              variant="body-sm"
              tone="secondary"
              className={styles.profileNote}
            >
              <LockKeyhole aria-hidden="true" /> Só seguidores aprovados veem.
              As visualizações aparecem só para você.
            </Text>
            <Text variant="body-sm" tone="secondary">
              4 capas de exemplo · {draftCount}{' '}
              {draftCount === 1 ? 'rascunho' : 'rascunhos'}
            </Text>
            <div className={styles.profileGrid}>
              <Button
                variant="surface"
                onClick={onCreate}
                leftIcon={<CirclePlus />}
              >
                Novo vídeo
              </Button>
              {[
                'application/profile/appProfileVideo1.png',
                'application/profile/appProfileVideo2.png',
                'feed/covers/feedBiaBase.png',
                'application/profile/appProfileVideo4.png',
              ].map((image, index) => (
                <AssetImage
                  key={image}
                  name={image}
                  alt={`Capa de exemplo ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
