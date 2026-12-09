import { IconButton, Text } from 'benquerer-ds';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './screen-header.module.css';

export function ScreenHeader({
  title,
  onBack,
  action,
}: {
  title: string;
  onBack?: () => void;
  action?: ReactNode;
}) {
  return (
    <header className={styles.screenHeader}>
      {onBack && (
        <IconButton
          className={styles.back}
          emphasis="tertiary"
          aria-label="Voltar"
          icon={<ArrowLeft />}
          onClick={onBack}
        />
      )}
      <Text as="h1" variant="title-md">
        {title}
      </Text>
      {action && <span className={styles.screenAction}>{action}</span>}
    </header>
  );
}
