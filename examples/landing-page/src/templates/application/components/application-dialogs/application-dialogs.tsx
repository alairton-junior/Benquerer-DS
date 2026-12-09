import {
  BottomSheet,
  Dialog,
  MenuItem,
  ProtectionConfirmation,
  Text,
  WhyAmISeeingThis,
} from 'benquerer-ds';
import type { ProtectionAction } from 'benquerer-ds';
import {
  Ban,
  BellOff,
  Bookmark,
  Captions,
  CircleHelp,
  EyeOff,
  Flag,
  HandHeart,
  Share2,
  ThumbsDown,
} from 'lucide-react';
import styles from './application-dialogs.module.css';

export type Overlay =
  | 'video'
  | 'profile'
  | 'recommendation'
  | 'protection'
  | 'report'
  | 'data'
  | 'care'
  | null;

const consequences = {
  block: [
    'Esta conta não poderá ver seu perfil ou interagir com você.',
    'Os vídeos da conta somem do seu feed.',
    'Você pode desfazer nas configurações.',
  ],
  mute: [
    'Os vídeos da conta somem do seu feed.',
    'A conta não recebe uma notificação.',
  ],
  restrict: ['Você passa a aprovar os comentários da conta nos seus vídeos.'],
} as const;

interface ApplicationDialogsProps {
  overlay: Overlay;
  author: string;
  protection: ProtectionAction;
  saved: boolean;
  captions: boolean;
  closeOverlay: (open: boolean) => void;
  setOverlay: (overlay: Overlay) => void;
  startProtection: (action: ProtectionAction) => void;
  applyProtection: (action: ProtectionAction) => void;
  hidePost: () => void;
  onShareProfile: () => void;
  onSharePost: () => void;
  onSavePost: () => void;
  onToggleCaptions: () => void;
  onUseUnpersonalizedFeed: () => void;
  onReport: () => void;
}

export function ApplicationDialogs({
  overlay,
  author,
  protection,
  saved,
  captions,
  closeOverlay,
  setOverlay,
  startProtection,
  applyProtection,
  hidePost,
  onShareProfile,
  onSharePost,
  onSavePost,
  onToggleCaptions,
  onUseUnpersonalizedFeed,
  onReport,
}: ApplicationDialogsProps) {
  return (
    <>
      {' '}
      <BottomSheet
        open={overlay === 'video' || overlay === 'profile'}
        onOpenChange={closeOverlay}
        context={overlay === 'profile' ? 'profile' : 'video'}
        title={overlay === 'profile' ? 'Opções do perfil' : 'Opções do vídeo'}
      >
        {overlay === 'profile' ? (
          <MenuItem
            icon={<Share2 />}
            onClick={() => {
              onShareProfile();
              closeOverlay(false);
            }}
          >
            Compartilhar perfil
          </MenuItem>
        ) : (
          <>
            <MenuItem
              icon={<Bookmark />}
              onClick={() => {
                onSavePost();
                closeOverlay(false);
              }}
            >
              {saved ? 'Remover dos salvos' : 'Salvar'}
            </MenuItem>
            <MenuItem
              icon={<Share2 />}
              onClick={() => {
                onSharePost();
                closeOverlay(false);
              }}
            >
              Compartilhar
            </MenuItem>
            <MenuItem
              icon={<Captions />}
              onClick={() => {
                onToggleCaptions();
                closeOverlay(false);
              }}
            >
              {captions
                ? 'Ocultar descrição no vídeo'
                : 'Mostrar descrição no vídeo'}
            </MenuItem>
          </>
        )}
        <div className={styles.safetyItems}>
          <Text as="h3" variant="label-sm" tone="secondary">
            Segurança e controle
          </Text>
          {overlay !== 'profile' && (
            <>
              <MenuItem icon={<ThumbsDown />} onClick={hidePost}>
                Não tenho interesse
              </MenuItem>
              <MenuItem
                icon={<CircleHelp />}
                onClick={() => setOverlay('recommendation')}
              >
                Por que estou vendo isso?
              </MenuItem>
            </>
          )}
          <MenuItem icon={<BellOff />} onClick={() => startProtection('mute')}>
            Silenciar conta
          </MenuItem>
          {overlay === 'profile' && (
            <MenuItem
              icon={<EyeOff />}
              onClick={() => startProtection('restrict')}
            >
              Restringir conta
            </MenuItem>
          )}
          <MenuItem icon={<Flag />} onClick={() => setOverlay('report')}>
            {overlay === 'profile' ? 'Denunciar perfil' : 'Denunciar vídeo'}
          </MenuItem>
          <MenuItem icon={<Ban />} onClick={() => startProtection('block')}>
            Bloquear conta
          </MenuItem>
          {overlay === 'profile' && (
            <MenuItem icon={<HandHeart />} onClick={() => setOverlay('care')}>
              Estou preocupado com alguém
            </MenuItem>
          )}
        </div>
      </BottomSheet>
      <WhyAmISeeingThis
        open={overlay === 'recommendation'}
        onOpenChange={closeOverlay}
        reasons={[
          {
            kind: 'activity',
            text: 'Este vídeo tem temas parecidos com os de publicações deste exemplo.',
          },
        ]}
        onShowLess={hidePost}
        onUseUnpersonalizedFeed={onUseUnpersonalizedFeed}
        onViewData={() => requestAnimationFrame(() => setOverlay('data'))}
      />
      <ProtectionConfirmation
        open={overlay === 'protection'}
        presentation="sheet"
        onOpenChange={closeOverlay}
        action={protection}
        target={author}
        consequences={consequences[protection]}
        onConfirm={applyProtection}
      />
      <Dialog
        open={overlay === 'report'}
        onOpenChange={closeOverlay}
        type="confirmation"
        eyebrow="Segurança"
        title="Denunciar conteúdo?"
        description="A denúncia fica registrada na sessão de demonstração."
        primaryAction={{
          children: 'Denunciar',
          onClick: onReport,
        }}
        secondaryAction={{ children: 'Cancelar' }}
      />
      <Dialog
        open={overlay === 'care'}
        onOpenChange={closeOverlay}
        eyebrow="Cuidado"
        title="Estou preocupado com alguém"
        description="Você pode conversar com uma pessoa adulta de confiança sobre o que viu."
        primaryAction={{ children: 'Entendi' }}
      />
      <Dialog
        open={overlay === 'data'}
        onOpenChange={closeOverlay}
        eyebrow="Recomendação"
        title="Dados usados"
        description="O exemplo usa uma lista fixa de publicações. Suas escolhas desta sessão ajustam só o feed da demonstração."
        primaryAction={{ children: 'Entendi' }}
      />
    </>
  );
}
