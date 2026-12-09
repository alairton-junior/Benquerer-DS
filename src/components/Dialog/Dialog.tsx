import { X } from 'lucide-react';
import { Dialog as Primitive } from 'radix-ui';
import { useRef, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import type { ButtonProps } from '../Button/Button.js';
import styles from './Dialog.module.css';

type DialogAction = Pick<
  ButtonProps,
  'children' | 'onClick' | 'disabled' | 'loading'
>;

export type DialogVariant =
  'consent' | 'confirmation' | 'destructive' | 'informative';

export interface DialogProps {
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  type?: DialogVariant;
  /** @deprecated Use type. */
  variant?: DialogVariant;
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  primaryAction: DialogAction;
  secondaryAction?: DialogAction;
  closeLabel?: string;
}

export function Dialog({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  variant,
  type = variant ?? 'informative',
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  closeLabel = 'Fechar',
}: DialogProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const safeAction = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const needsSafeFocus = type !== 'informative';

  return (
    <Primitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      {trigger && <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>}
      <div ref={setContainer} className={styles.portal} />
      {container && (
        <Primitive.Portal container={container}>
          <Primitive.Overlay className={styles.overlay} />
          <Primitive.Content
            className={styles.dialog}
            onOpenAutoFocus={(event) => {
              if (!needsSafeFocus) return;
              const target = safeAction.current?.disabled
                ? close.current
                : (safeAction.current ?? close.current);
              if (target) {
                event.preventDefault();
                target.focus();
              }
            }}
            onPointerDownOutside={(event) => {
              if (type !== 'informative') event.preventDefault();
            }}
          >
            <header className={styles.header}>
              <span>{eyebrow}</span>
              <Primitive.Close
                aria-label={closeLabel}
                ref={close}
                className={styles.close}
              >
                <X aria-hidden="true" />
              </Primitive.Close>
            </header>
            <Primitive.Title className={styles.title}>{title}</Primitive.Title>
            <Primitive.Description className={styles.description}>
              {description}
            </Primitive.Description>
            <footer className={styles.actions}>
              {secondaryAction && (
                <Primitive.Close asChild>
                  <Button
                    {...secondaryAction}
                    ref={safeAction}
                    variant="outline"
                    color={type === 'consent' ? 'primary' : 'neutral'}
                  />
                </Primitive.Close>
              )}
              <Primitive.Close asChild>
                <Button
                  {...primaryAction}
                  variant={type === 'consent' ? 'outline' : 'solid'}
                  color={type === 'destructive' ? 'danger' : 'primary'}
                />
              </Primitive.Close>
            </footer>
          </Primitive.Content>
        </Primitive.Portal>
      )}
    </Primitive.Root>
  );
}
