import {
  CircleAlert,
  CircleCheck,
  CircleX,
  Info,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import styles from './Alert.module.css';

const icons = {
  info: Info,
  success: CircleCheck,
  warning: CircleAlert,
  error: CircleX,
  protection: ShieldCheck,
  care: LifeBuoy,
};

export type AlertTone = keyof typeof icons;

type AlertAction =
  | { actionLabel: string; onAction: () => void }
  | { actionLabel?: never; onAction?: never };

export type AlertProps = Omit<
  ComponentPropsWithRef<'div'>,
  'title' | 'children' | 'role'
> &
  AlertAction & {
    tone?: AlertTone;
    title: ReactNode;
    message: ReactNode;
    announce?: 'polite' | 'assertive';
  };

export function Alert({
  tone = 'info',
  title,
  message,
  actionLabel,
  onAction,
  announce,
  className,
  ...props
}: AlertProps) {
  const Icon = icons[tone];

  return (
    <div
      {...props}
      data-tone={tone}
      className={[styles.alert, className].filter(Boolean).join(' ')}
    >
      <Icon aria-hidden="true" className={styles.icon} />
      <div className={styles.content}>
        <div
          role={
            announce === 'assertive'
              ? 'alert'
              : announce === 'polite'
                ? 'status'
                : undefined
          }
        >
          <Text variant="label-lg" tone="inherit">
            {title}
          </Text>
          <Text variant="body-sm" tone="inherit" className={styles.message}>
            {message}
          </Text>
        </div>
        {onAction && (
          <Button
            onClick={onAction}
            variant="ghost"
            size="sm"
            className={styles.action}
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
