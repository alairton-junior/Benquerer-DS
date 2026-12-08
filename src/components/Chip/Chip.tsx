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
    variant?: 'category';
  };

type FilterProps = ChipBaseProps &
  Omit<ComponentPropsWithRef<typeof Toggle.Root>, 'asChild'> & {
    variant: 'filter';
  };

type RemovableProps = ChipBaseProps &
  Omit<ComponentPropsWithRef<'button'>, 'onClick' | 'type'> & {
    variant: 'removable';
    removeLabel: string;
    onRemove: () => void;
  };

export type ChipProps = CategoryProps | FilterProps | RemovableProps;

export function Chip(props: ChipProps) {
  const className = [styles.chip, props.className].filter(Boolean).join(' ');

  if (props.variant === 'filter') {
    const { variant, children, ...buttonProps } = props;
    return (
      <Toggle.Root
        {...buttonProps}
        type="button"
        className={className}
        data-variant={variant}
      >
        <Check className={styles.check} aria-hidden="true" />
        {children}
      </Toggle.Root>
    );
  }

  if (props.variant === 'removable') {
    const { variant, children, removeLabel, onRemove, ...buttonProps } = props;
    return (
      <button
        {...buttonProps}
        type="button"
        className={className}
        data-variant={variant}
        aria-label={removeLabel}
        onClick={onRemove}
      >
        {children}
        <X aria-hidden="true" />
      </button>
    );
  }

  const { variant = 'category', ...spanProps } = props;
  return <span {...spanProps} className={className} data-variant={variant} />;
}
