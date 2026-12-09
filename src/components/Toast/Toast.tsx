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
type ToastAnnouncementType = NonNullable<
  ComponentPropsWithoutRef<typeof Primitive.Root>['type']
>;
export type ToastProviderProps = ComponentPropsWithoutRef<
  typeof Primitive.Provider
>;

export interface ToastProps extends Omit<
  ComponentPropsWithoutRef<typeof Primitive.Root>,
  'asChild' | 'children' | 'type'
> {
  children: ReactNode;
  type?: ToastVariant | ToastAnnouncementType;
  announcementType?: ToastAnnouncementType;
  /** @deprecated Use type for the visual appearance. */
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
  variant,
  type,
  announcementType,
  action,
  closeLabel = 'Dispensar notificação',
  className,
  ...props
}: ToastProps) {
  const isAnnouncementType = type === 'foreground' || type === 'background';
  const tone = (isAnnouncementType ? variant : (type ?? variant)) ?? 'info';
  const priority = announcementType ?? (isAnnouncementType ? type : undefined);
  const Icon = icons[tone];
  return (
    <Primitive.Root
      {...props}
      type={priority}
      data-variant={tone}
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
