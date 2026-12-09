import type { ReactNode } from 'react';
import styles from './action-link.module.css';

export function ActionLink({
  href,
  children,
  variant = 'solid',
  size = 'lg',
}: {
  href: string;
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'on-brand' | 'surface' | 'outline-neutral';
  size?: 'md' | 'lg';
}) {
  return (
    <a
      href={href}
      className={styles.actionLink}
      data-variant={variant}
      data-size={size}
    >
      {children}
    </a>
  );
}
