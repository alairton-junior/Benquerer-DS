import { Timer } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useEffect, useId, useRef } from 'react';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import { SafetyDialog } from './SafetyDialog.js';
import type { SafetyDialogProps } from './SafetyDialog.js';
import styles from './Safety.module.css';

export interface BreakReminderProps extends Omit<
  SafetyDialogProps,
  'presentation'
> {
  type?: 'endOfBlock';
  presentation?: 'inline' | 'dialog';
  watched: number;
  total: number;
  onLeave: () => void;
  onContinue: () => void;
  message?: string;
  focusOnMount?: boolean;
  onCloseAutoFocus?: (event: Event) => void;
}

export function BreakReminder({
  type = 'endOfBlock',
  presentation = 'inline',
  watched,
  total,
  onLeave,
  onContinue,
  message = 'Esses são os vídeos de hoje das contas que você segue.',
  focusOnMount = true,
  onCloseAutoFocus,
  ...dialog
}: BreakReminderProps) {
  const titleId = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const modal = presentation === 'dialog';

  useEffect(() => {
    if (!modal && focusOnMount) title.current?.focus();
  }, [focusOnMount, modal]);

  const heading = (
    <Text
      ref={title}
      as="h2"
      {...(modal ? {} : { id: titleId })}
      variant="title-md"
      tone="inherit"
      tabIndex={-1}
      className={styles.focusableHeading}
    >
      Você viu {watched} de {total}
    </Text>
  );
  const description = <Text tone="inherit">{message}</Text>;
  const leave = (
    <Button variant="outline" color="neutral" onClick={onLeave}>
      Sair por agora
    </Button>
  );
  const continueButton = (
    <Button variant="outline" color="neutral" onClick={onContinue}>
      Ver mais vídeos
    </Button>
  );

  const content = (
    <>
      <Timer className={styles.timer} aria-hidden="true" />
      <Text as="span" variant="label-sm" tone="inherit">
        VOCÊ VIU TUDO
      </Text>
      {modal ? <Dialog.Title asChild>{heading}</Dialog.Title> : heading}
      {modal ? (
        <Dialog.Description asChild>{description}</Dialog.Description>
      ) : (
        description
      )}
      <div className={styles.breakActions}>
        {modal ? <Dialog.Close asChild>{leave}</Dialog.Close> : leave}
        {modal ? (
          <Dialog.Close asChild>{continueButton}</Dialog.Close>
        ) : (
          continueButton
        )}
      </div>
    </>
  );

  if (modal) {
    return (
      <SafetyDialog
        {...dialog}
        className={styles.breakDialog}
        focusTarget={focusOnMount ? title : undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <div data-type={type} className={styles.breakContent}>
          {content}
        </div>
      </SafetyDialog>
    );
  }

  return (
    <section
      className={styles.breakReminder}
      data-type={type}
      aria-labelledby={titleId}
    >
      {content}
    </section>
  );
}
