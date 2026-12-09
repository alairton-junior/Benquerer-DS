import { Dialog } from 'radix-ui';
import { useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import styles from './BottomSheet.module.css';

export interface BottomSheetProps {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  context?: 'video' | 'comment' | 'profile';
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
  onCloseAutoFocus?: (event: Event) => void;
}

export function BottomSheet({
  title,
  description,
  children,
  context = 'video',
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  closeLabel = 'Fechar',
  onCloseAutoFocus,
}: BottomSheetProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <Dialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <div ref={setContainer} className={styles.portal} />
      {container && (
        <Dialog.Portal container={container}>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content
            className={styles.sheet}
            data-context={context}
            onCloseAutoFocus={onCloseAutoFocus}
            {...(description == null && { 'aria-describedby': undefined })}
          >
            <span aria-hidden="true" className={styles.handle} />
            <Dialog.Title className={styles.title}>{title}</Dialog.Title>
            {description != null && (
              <Dialog.Description className={styles.description}>
                {description}
              </Dialog.Description>
            )}
            <div className={styles.body}>{children}</div>
            <footer className={styles.footer}>
              <Dialog.Close asChild>
                <Button variant="outline" color="neutral">
                  {closeLabel}
                </Button>
              </Dialog.Close>
            </footer>
          </Dialog.Content>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}
