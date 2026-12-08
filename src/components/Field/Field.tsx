import { CircleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './Field.module.css';

export interface FieldTextProps {
  label: ReactNode;
  helperText?: ReactNode;
  errorMessage?: ReactNode;
}

interface FieldProps extends FieldTextProps {
  id: string;
  children: ReactNode;
}

export function Field({
  id,
  label,
  helperText,
  errorMessage,
  children,
}: FieldProps) {
  const message = errorMessage ?? helperText;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children}
      {message != null && (
        <div
          id={`${id}-message`}
          className={styles.message}
          data-error={errorMessage != null || undefined}
        >
          {errorMessage != null && <CircleAlert aria-hidden="true" />}
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
