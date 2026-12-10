import { Dialog, ProtectionConfirmation, WhyAmISeeingThis } from 'benquerer-ds';
import type { ProtectionAction } from 'benquerer-ds';
import { OptionsSheet } from './options-sheet';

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
      <OptionsSheet
        open={overlay === 'video' || overlay === 'profile'}
        profile={overlay === 'profile'}
        saved={saved}
        captions={captions}
        closeOverlay={closeOverlay}
        setOverlay={setOverlay}
        startProtection={startProtection}
        hidePost={hidePost}
        onShareProfile={onShareProfile}
        onSharePost={onSharePost}
        onSavePost={onSavePost}
        onToggleCaptions={onToggleCaptions}
      />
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
