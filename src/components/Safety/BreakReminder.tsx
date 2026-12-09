import { Timer } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { Button } from '../Button/Button.js';
import { Text } from '../Text/Text.js';
import styles from './Safety.module.css';

export interface BreakReminderProps {
  type?: 'endOfBlock';
  watched: number;
  total: number;
  onLeave: () => void;
  onContinue: () => void;
  message?: string;
  focusOnMount?: boolean;
}

export function BreakReminder({
  type = 'endOfBlock',
  watched,
  total,
  onLeave,
  onContinue,
  message = 'Esses são os vídeos de hoje das contas que você segue.',
  focusOnMount = true,
}: BreakReminderProps) {
  const titleId = useId();
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) title.current?.focus();
  }, [focusOnMount]);

  return (
    <section
      className={styles.breakReminder}
      data-type={type}
      aria-labelledby={titleId}
    >
      <Timer className={styles.timer} aria-hidden="true" />
      <Text as="span" variant="label-sm" tone="inherit">
        VOCÊ VIU TUDO
      </Text>
      <Text
        ref={title}
        as="h2"
        id={titleId}
        variant="title-md"
        tone="inherit"
        tabIndex={-1}
        className={styles.focusableHeading}
      >
        Você viu {watched} de {total}
      </Text>
      <Text tone="inherit">{message}</Text>
      <div className={styles.breakActions}>
        <Button variant="outline" color="neutral" onClick={onLeave}>
          Sair por agora
        </Button>
        <Button variant="outline" color="neutral" onClick={onContinue}>
          Ver mais vídeos
        </Button>
      </div>
    </section>
  );
}
