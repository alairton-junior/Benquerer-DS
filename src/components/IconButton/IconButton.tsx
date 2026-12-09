import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithRef, MouseEvent, ReactElement } from 'react';
import styles from './IconButton.module.css';

const iconButton = cva(styles.button, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      tertiary: styles.tertiary,
      onMedia: styles.onMedia,
    },
    size: { sm: styles.small, md: styles.medium, lg: styles.large },
  },
});

type Variants = VariantProps<typeof iconButton>;

export interface IconButtonProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'aria-label'
> {
  'aria-label': string;
  icon: ReactElement;
  emphasis?: NonNullable<Variants['variant']>;
  /** @deprecated Use emphasis. */
  variant?: NonNullable<Variants['variant']>;
  toggled?: boolean;
  size?: NonNullable<Variants['size']>;
}

export function IconButton({
  icon,
  variant,
  emphasis = variant ?? 'primary',
  size = 'md',
  toggled,
  'aria-pressed': ariaPressed,
  type = 'button',
  className,
  'aria-disabled': ariaDisabled,
  onClick,
  ...props
}: IconButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (ariaDisabled === true || ariaDisabled === 'true') {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      {...props}
      type={type}
      aria-disabled={ariaDisabled}
      aria-pressed={toggled ?? ariaPressed}
      onClick={handleClick}
      className={iconButton({ variant: emphasis, size, className })}
      data-benquerer-component="icon-button"
    >
      <span className={styles.surface} aria-hidden="true">
        <span className={styles.icon}>{icon}</span>
      </span>
    </button>
  );
}
