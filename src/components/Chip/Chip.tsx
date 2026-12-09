import { Check, X } from 'lucide-react';
import { Toggle } from 'radix-ui';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import styles from './Chip.module.css';

interface ChipBaseProps {
  children: ReactNode;
  className?: string;
}

type CategoryProps = ChipBaseProps &
  ComponentPropsWithRef<'span'> & {
    type?: 'category';
    /** @deprecated Use type. */
    variant?: 'category';
  };

type FilterProps = ChipBaseProps &
  Omit<ComponentPropsWithRef<typeof Toggle.Root>, 'asChild' | 'type'> &
  (
    | { type: 'filter'; variant?: 'filter' }
    | { variant: 'filter'; type?: 'filter' | 'button' | 'submit' | 'reset' }
  );

type RemovableProps = ChipBaseProps &
  Omit<ComponentPropsWithRef<'button'>, 'onClick' | 'type'> & {
    removeLabel: string;
    onRemove: () => void;
  } & (
    | { type: 'removable'; variant?: 'removable' }
    | { variant: 'removable'; type?: 'removable' }
  );

export type ChipProps = CategoryProps | FilterProps | RemovableProps;

export function Chip(props: ChipProps) {
  const className = [styles.chip, props.className].filter(Boolean).join(' ');

  if (props.type === 'filter' || props.variant === 'filter') {
    const { variant, type, children, ...buttonProps } = props;
    return (
      <Toggle.Root
        {...buttonProps}
        type="button"
        className={className}
        data-variant={variant ?? type}
      >
        <Check className={styles.check} aria-hidden="true" />
        {children}
      </Toggle.Root>
    );
  }

  if (props.type === 'removable' || props.variant === 'removable') {
    const { variant, type, children, removeLabel, onRemove, ...buttonProps } =
      props;
    return (
      <button
        {...buttonProps}
        type="button"
        className={className}
        data-variant={variant ?? type}
        aria-label={removeLabel}
        onClick={onRemove}
      >
        {children}
        <X aria-hidden="true" />
      </button>
    );
  }

  const { variant, type, ...spanProps } = props;
  return (
    <span
      {...spanProps}
      className={className}
      data-variant={variant ?? type ?? 'category'}
    />
  );
}
