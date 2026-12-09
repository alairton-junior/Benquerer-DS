import { cva } from 'class-variance-authority';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Text } from '../Text/Text.js';
import styles from './AdLabel.module.css';

const adLabel = cva(styles.label, {
  variants: { background: { light: styles.light, onMedia: styles.onMedia } },
});

export interface AdLabelProps extends ComponentPropsWithRef<'span'> {
  background?: 'light' | 'onMedia';
  icon?: ReactNode;
}

export function AdLabel({
  background = 'light',
  icon,
  children = 'Publicidade',
  className,
  ...props
}: AdLabelProps) {
  return (
    <Text
      {...props}
      as="span"
      variant="label-sm"
      tone="inherit"
      className={adLabel({ background, className })}
    >
      <span aria-hidden="true" className={styles.icon}>
        {icon ?? <span className={styles.megaphone} />}
      </span>
      {children}
    </Text>
  );
}
