import type { ComponentPropsWithRef } from 'react';
import styles from './Logo.module.css';

export interface LogoProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children' | 'color' | 'role'
> {
  format?: 'full' | 'reduced';
  size?: 'sm' | 'md' | 'lg';
  color?: 'brand' | 'navy' | 'orange' | 'white';
  mode?: 'light' | 'dark';
  decorative?: boolean;
}

export function Logo({
  format = 'full',
  size = 'md',
  color = 'brand',
  mode,
  decorative = false,
  className,
  'aria-label': label = 'Benquerer',
  ...props
}: LogoProps) {
  return (
    <span
      {...props}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || props['aria-hidden']}
      className={className ? styles.logo + ' ' + className : styles.logo}
      data-format={format}
      data-size={size}
      data-color={color}
      data-mode={mode}
    >
      <span aria-hidden="true">{format === 'full' ? 'benquerer' : 'b'}</span>
      <span className={styles.dot} aria-hidden="true">
        .
      </span>
    </span>
  );
}
