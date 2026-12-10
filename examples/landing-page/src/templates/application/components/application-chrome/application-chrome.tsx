import { IconButton, Logo, Text } from 'benquerer-ds';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import type { Theme } from '../../../../hooks/use-theme';
import styles from './application-chrome.module.css';

export function ApplicationAbout() {
  return (
    <aside className={styles.about} aria-label="Sobre a demonstração">
      <Logo size="md" decorative />
      <Text as="h1" variant="title-lg">
        Esta é uma demonstração do aplicativo Benquerer.
      </Text>
      <Text tone="secondary">
        Explore os vídeos e experimente os controles de privacidade e segurança.
      </Text>
    </aside>
  );
}

export function ApplicationHeader({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <header className={styles.utility}>
      <a
        href={`./?theme=${theme}`}
        className={styles.landingLink}
        aria-label="Voltar para a landing page do Benquerer"
      >
        <ArrowLeft aria-hidden="true" />
        <Logo size="sm" decorative />
      </a>
      <IconButton
        emphasis="primary"
        size="sm"
        aria-label="Modo escuro"
        toggled={theme === 'dark'}
        icon={theme === 'dark' ? <Sun /> : <Moon />}
        onClick={onToggleTheme}
      />
    </header>
  );
}
