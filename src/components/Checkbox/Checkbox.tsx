import { Check, CircleAlert, Minus } from 'lucide-react';
import { Checkbox as Primitive } from 'radix-ui';
import { useId } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Text } from '../Text/Text.js';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<
  ComponentPropsWithRef<typeof Primitive.Root>,
  'asChild' | 'children' | 'type'
> {
  label: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
}

export function Checkbox({
  id,
  label,
  description,
  errorMessage,
  className,
  disabled,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId =
    description != null ? checkboxId + '-description' : undefined;
  const errorId = errorMessage != null ? checkboxId + '-error' : undefined;

  return (
    <div
      className={[styles.field, className].filter(Boolean).join(' ')}
      data-disabled={disabled || undefined}
    >
      <Primitive.Root
        {...props}
        id={checkboxId}
        disabled={disabled}
        aria-invalid={errorId ? true : invalid}
        aria-describedby={
          [describedBy, descriptionId, errorId].filter(Boolean).join(' ') ||
          undefined
        }
        className={styles.control}
      >
        <Primitive.Indicator className={styles.indicator} aria-hidden="true">
          <Check className={styles.check} />
          <Minus className={styles.minus} />
        </Primitive.Indicator>
      </Primitive.Root>
      <div className={styles.copy}>
        <Text
          as="label"
          htmlFor={checkboxId}
          variant="label-md"
          tone="inherit"
          className={styles.label}
        >
          {label}
        </Text>
        {descriptionId && (
          <Text
            id={descriptionId}
            variant="body-sm"
            tone="inherit"
            className={styles.description}
          >
            {description}
          </Text>
        )}
        {errorId && (
          <Text
            id={errorId}
            variant="body-sm"
            tone="inherit"
            className={styles.error}
          >
            <CircleAlert aria-hidden="true" />
            {errorMessage}
          </Text>
        )}
      </div>
    </div>
  );
}
