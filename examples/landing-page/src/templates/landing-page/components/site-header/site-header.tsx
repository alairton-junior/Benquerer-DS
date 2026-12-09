import { IconButton, Logo } from 'benquerer-ds';
import { Moon, Sun } from 'lucide-react';
import { links } from '../../../../config/links';
import { DownloadAction } from '../download-action';
import type { Theme } from '../../../../hooks/use-theme';
import styles from './site-header.module.css';
import layout from '../../landing-page.module.css';

export function SiteHeader({
  theme,
  toggleTheme,
}: {
  theme: Theme;
  toggleTheme: () => void;
}) {
  return (
    <header className={styles.header}>
      <div className={`${layout.container} ${styles.inner}`}>
        <a href="#inicio" aria-label="Benquerer, início">
          <Logo
            color="white"
            size="sm"
            decorative
            className={styles.headerLogo}
          />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#como-protegemos">Como protegemos</a>
          <a href={links.storybook}>Storybook</a>
          <a href="#para-cada-idade">Para cada idade</a>
          <a href="#para-familias">Para famílias</a>
        </nav>
        <div className={styles.headerAction}>
          <IconButton
            emphasis="secondary"
            size="sm"
            aria-label="Modo escuro"
            aria-pressed={theme === 'dark'}
            title={
              theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
            }
            icon={theme === 'dark' ? <Sun /> : <Moon />}
            onClick={toggleTheme}
          />
          <DownloadAction size="md" />
        </div>
      </div>
    </header>
  );
}
