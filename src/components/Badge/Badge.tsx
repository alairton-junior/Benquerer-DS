import type { ComponentPropsWithRef } from 'react';
import styles from './Badge.module.css';

export type BadgeColor = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'color'
> {
  color?: BadgeColor;
}

export function Badge({ color = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      data-color={color}
      className={[styles.badge, className].filter(Boolean).join(' ')}
    />
  );
}
