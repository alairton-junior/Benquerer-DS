import { BottomSheet, MenuItem, Text } from 'benquerer-ds';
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
import type { Overlay } from './application-dialogs';
import styles from './options-sheet.module.css';

export function OptionsSheet({
  open,
  profile,
  saved,
  captions,
  closeOverlay,
  setOverlay,
  startProtection,
  hidePost,
  onShareProfile,
  onSharePost,
  onSavePost,
  onToggleCaptions,
}: {
  open: boolean;
  profile: boolean;
  saved: boolean;
  captions: boolean;
  closeOverlay: (open: boolean) => void;
  setOverlay: (value: Overlay) => void;
  startProtection: (action: ProtectionAction) => void;
  hidePost: () => void;
  onShareProfile: () => void;
  onSharePost: () => void;
  onSavePost: () => void;
  onToggleCaptions: () => void;
}) {
  return (
    <BottomSheet
      open={open}
      onOpenChange={closeOverlay}
      context={profile ? 'profile' : 'video'}
      title={profile ? 'Opções do perfil' : 'Opções do vídeo'}
    >
      {profile ? (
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
        {!profile && (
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
        {profile && (
          <MenuItem
            icon={<EyeOff />}
            onClick={() => startProtection('restrict')}
          >
            Restringir conta
          </MenuItem>
        )}
        <MenuItem icon={<Flag />} onClick={() => setOverlay('report')}>
          {profile ? 'Denunciar perfil' : 'Denunciar vídeo'}
        </MenuItem>
        <MenuItem icon={<Ban />} onClick={() => startProtection('block')}>
          Bloquear conta
        </MenuItem>
        {profile && (
          <MenuItem icon={<HandHeart />} onClick={() => setOverlay('care')}>
            Estou preocupado com alguém
          </MenuItem>
        )}
      </div>
    </BottomSheet>
  );
}
