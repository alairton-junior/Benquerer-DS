import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react';
import styles from './Button.module.css';

const button = cva(styles.button, {
  variants: {
    variant: {
      solid: styles.solid,
      soft: styles.soft,
      surface: styles.surfaceVariant,
      outline: styles.outline,
      ghost: styles.ghost,
    },
    size: {
      sm: styles.small,
      md: styles.medium,
      lg: styles.large,
    },
  },
});

type ButtonVariants = VariantProps<typeof button>;

export type ButtonColor =
  | 'primary'
  | 'info'
  | 'blue'
  | 'neutral'
  | 'purple'
  | 'teal'
  | 'success'
  | 'green'
  | 'warning'
  | 'amber'
  | 'danger'
  | 'red';

export interface ButtonProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'color' | 'children'
> {
  children: ReactNode;
  variant?: NonNullable<ButtonVariants['variant']>;
  size?: NonNullable<ButtonVariants['size']>;
  color?: ButtonColor;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
}

export function Button({
  children,
  variant = 'solid',
  size = 'md',
  color = 'primary',
  leftIcon,
  rightIcon,
  loading,
  loadingLabel = 'Carregando…',
  disabled,
  type = 'button',
  className,
  onClick,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading || ariaDisabled === true || ariaDisabled === 'true') {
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
      disabled={disabled}
      aria-disabled={loading || ariaDisabled}
      aria-busy={loading || props['aria-busy']}
      className={button({ variant, size, className })}
      data-benquerer-component="button"
      data-variant={variant}
      data-color={color}
      data-loading={loading || undefined}
      onClick={handleClick}
    >
      <span className={styles.surface}>
        <span className={styles.content} hidden={loading}>
          {leftIcon != null && (
            <span className={styles.icon} aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <span>{children}</span>
          {rightIcon != null && (
            <span className={styles.icon} aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </span>
        {loading !== undefined && (
          <span className={styles.content} hidden={!loading}>
            <span className={styles.spinner} aria-hidden="true" />
            <span>{loadingLabel}</span>
          </span>
        )}
      </span>
    </button>
  );
}
