import { ChevronRight } from 'lucide-react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Text } from '../Text/Text.js';
import styles from './MenuItem.module.css';

export interface MenuItemProps extends ComponentPropsWithRef<'button'> {
  icon?: ReactNode;
  hasChevron?: boolean;
}

export function MenuItem({
  icon,
  hasChevron,
  children,
  className,
  type = 'button',
  ...props
}: MenuItemProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `${styles.item} ${className}` : styles.item}
    >
      {icon && (
        <span aria-hidden="true" className={styles.icon}>
          {icon}
        </span>
      )}
      <Text as="span" variant="body-md" tone="inherit" className={styles.label}>
        {children}
      </Text>
      {hasChevron && (
        <ChevronRight aria-hidden="true" className={styles.chevron} />
      )}
    </button>
  );
}
