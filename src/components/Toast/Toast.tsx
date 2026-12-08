import { CircleX, CircleCheck, Info, ShieldCheck, X } from 'lucide-react';
import { Toast as Primitive } from 'radix-ui';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import styles from './Toast.module.css';

const icons = {
  info: Info,
  success: CircleCheck,
  protection: ShieldCheck,
  error: CircleX,
};

export type ToastVariant = keyof typeof icons;
export type ToastProviderProps = ComponentPropsWithoutRef<
  typeof Primitive.Provider
>;

export interface ToastProps extends Omit<
  ComponentPropsWithoutRef<typeof Primitive.Root>,
  'asChild' | 'children'
> {
  children: ReactNode;
  variant?: ToastVariant;
  closeLabel?: string;
  action?: { label: string; altText: string; onClick: () => void };
}

export function ToastProvider({
  children,
  label = 'Notificação',
  ...props
}: ToastProviderProps) {
  return (
    <Primitive.Provider {...props} label={label}>
      {children}
      <Primitive.Viewport
        className={styles.viewport}
        label="Notificações ({hotkey})"
      />
    </Primitive.Provider>
  );
}

export function Toast({
  children,
  variant = 'info',
  action,
  closeLabel = 'Dispensar notificação',
  className,
  ...props
}: ToastProps) {
  const Icon = icons[variant];
  return (
    <Primitive.Root
      {...props}
      data-variant={variant}
      className={[styles.toast, className].filter(Boolean).join(' ')}
    >
      <Icon aria-hidden="true" className={styles.icon} />
      <Primitive.Description className={styles.message}>
        {children}
      </Primitive.Description>
      {action && (
        <Primitive.Action
          altText={action.altText}
          onClick={action.onClick}
          className={styles.action}
        >
          {action.label}
        </Primitive.Action>
      )}
      <Primitive.Close className={styles.close} aria-label={closeLabel}>
        <X aria-hidden="true" className={styles.icon} />
      </Primitive.Close>
    </Primitive.Root>
  );
}
