import { Ban, Check, ShieldCheck, VolumeX } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef } from 'react';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import { SafetyDialog } from './SafetyDialog.js';
import type { SafetyDialogProps } from './SafetyDialog.js';
import styles from './Safety.module.css';

const actions = {
  block: { label: 'Bloquear', icon: Ban },
  mute: { label: 'Silenciar', icon: VolumeX },
  restrict: { label: 'Restringir', icon: ShieldCheck },
};

export type ProtectionAction = keyof typeof actions;

export interface ProtectionConfirmationProps extends SafetyDialogProps {
  action: ProtectionAction;
  target: string;
  consequences: readonly [string, ...string[]];
  onConfirm: (action: ProtectionAction) => void;
  onCancel?: () => void;
}

export function ProtectionConfirmation({
  action,
  target,
  consequences,
  onConfirm,
  onCancel,
  ...dialog
}: ProtectionConfirmationProps) {
  const cancel = useRef<HTMLButtonElement>(null);
  const { label, icon: Icon } = actions[action];

  return (
    <SafetyDialog {...dialog} focusTarget={cancel}>
      <span className={styles.protectionIcon}>
        <Icon aria-hidden="true" />
      </span>
      <Dialog.Title asChild>
        <Text as="h2" variant="title-md">
          {label} {target}?
        </Text>
      </Dialog.Title>
      <Dialog.Description asChild>
        <ul className={styles.effects}>
          {consequences.map((consequence) => (
            <li key={consequence}>
              <Check aria-hidden="true" />
              <Text as="span" variant="body-sm" tone="secondary">
                {consequence}
              </Text>
            </li>
          ))}
        </ul>
      </Dialog.Description>
      <div className={styles.actions}>
        <Dialog.Close asChild>
          <Button
            ref={cancel}
            variant="outline"
            color="neutral"
            onClick={onCancel}
          >
            Cancelar
          </Button>
        </Dialog.Close>
        <Dialog.Close asChild>
          <Button onClick={() => onConfirm(action)}>{label}</Button>
        </Dialog.Close>
      </div>
    </SafetyDialog>
  );
}
