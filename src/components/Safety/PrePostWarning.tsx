import { CircleHelp, ShieldCheck } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import { SafetyDialog } from './SafetyDialog.js';
import type { SafetyDialogProps } from './SafetyDialog.js';
import styles from './Safety.module.css';

const warnings = {
  offensiveLanguage: {
    icon: CircleHelp,
    eyebrow: 'Antes de publicar',
    title: 'Quer revisar o comentário?',
    message: 'Algumas palavras podem magoar. A decisão de publicar é sua.',
  },
  personalData: {
    icon: ShieldCheck,
    eyebrow: 'Sua segurança',
    title: 'Quer tirar seus dados?',
    message: 'Telefone e escola ajudam desconhecidos a encontrar você.',
  },
};

export interface PrePostWarningProps extends SafetyDialogProps {
  type: keyof typeof warnings;
  excerpt: ReactNode;
  onEdit: () => void;
  onPublishAnyway: () => void;
}

export function PrePostWarning({
  type,
  excerpt,
  onEdit,
  onPublishAnyway,
  ...dialog
}: PrePostWarningProps) {
  const edit = useRef<HTMLButtonElement>(null);
  const { icon: Icon, eyebrow, title, message } = warnings[type];

  return (
    <SafetyDialog {...dialog} focusTarget={edit}>
      <header className={styles.warningEyebrow} data-type={type}>
        <Icon aria-hidden="true" />
        <Text as="span" variant="label-sm" tone="inherit">
          {eyebrow}
        </Text>
      </header>
      <Dialog.Title asChild>
        <Text as="h2" variant="title-sm">
          {title}
        </Text>
      </Dialog.Title>
      <Text as="div" className={styles.excerpt}>
        {excerpt}
      </Text>
      <Dialog.Description asChild>
        <Text variant="body-sm" tone="secondary">
          {message}
        </Text>
      </Dialog.Description>
      <div className={styles.actions}>
        <Dialog.Close asChild>
          <Button variant="outline" onClick={onPublishAnyway}>
            Publicar mesmo assim
          </Button>
        </Dialog.Close>
        <Dialog.Close asChild>
          <Button ref={edit} onClick={onEdit}>
            Editar
          </Button>
        </Dialog.Close>
      </div>
    </SafetyDialog>
  );
}
