import { useId } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Field } from '../Field/Field.js';
import type { FieldTextProps } from '../Field/Field.js';
import styles from '../Field/Field.module.css';

export interface TextFieldProps
  extends Omit<ComponentPropsWithRef<'input'>, 'children'>, FieldTextProps {}

export function TextField({
  id,
  label,
  helperText,
  errorMessage,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const messageId =
    (errorMessage ?? helperText) != null ? fieldId + '-message' : undefined;

  return (
    <Field
      id={fieldId}
      label={label}
      helperText={helperText}
      errorMessage={errorMessage}
    >
      <input
        {...props}
        id={fieldId}
        className={[styles.control, className].filter(Boolean).join(' ')}
        aria-invalid={errorMessage != null || invalid}
        aria-describedby={
          [describedBy, messageId].filter(Boolean).join(' ') || undefined
        }
      />
    </Field>
  );
}
