import { Dialog } from 'radix-ui';
import { useState } from 'react';
import type { ReactElement, ReactNode, RefObject } from 'react';
import styles from './Safety.module.css';

export interface SafetyDialogProps {
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  presentation?: 'panel' | 'sheet';
  onOpenChange?: (open: boolean) => void;
}

interface SafetyDialogContentProps extends SafetyDialogProps {
  children: ReactNode;
  className?: string;
  focusTarget?: RefObject<HTMLElement | null>;
  mode?: 'panel' | 'sheet';
  hasDescription?: boolean;
  onCloseAutoFocus?: (event: Event) => void;
}

export function SafetyDialog({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  children,
  className,
  focusTarget,
  presentation,
  mode = presentation ?? 'panel',
  hasDescription = true,
  onCloseAutoFocus,
}: SafetyDialogContentProps) {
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
            className={
              className ? `${styles.dialog} ${className}` : styles.dialog
            }
            data-mode={mode}
            onCloseAutoFocus={onCloseAutoFocus}
            {...(!hasDescription && { 'aria-describedby': undefined })}
            onPointerDownOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => {
              if (focusTarget?.current) {
                event.preventDefault();
                focusTarget.current.focus();
              }
            }}
          >
            {children}
          </Dialog.Content>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}
