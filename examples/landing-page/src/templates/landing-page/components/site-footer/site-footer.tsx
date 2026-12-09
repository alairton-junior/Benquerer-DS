import { Logo, Text } from 'benquerer-ds';
import { links } from '../../../../config/links';
import styles from './site-footer.module.css';
import layout from '../../landing-page.module.css';

export function SiteFooter() {
  const items = [
    ['Privacidade', links.privacy],
    ['Segurança', '#como-protegemos'],
    ['Central de ajuda', links.help],
    ['Acessibilidade', links.accessibility],
    ['Entrega do desafio', './entrega.html'],
    ['Storybook', links.storybook],
    ['GitHub', links.github],
  ] as const;

  return (
    <footer className={styles.footer}>
      <div className={`${layout.container} ${styles.footerLayout}`}>
        <a href="#inicio" aria-label="b. Benquerer, início">
          <Logo format="reduced" size="sm" decorative />
        </a>
        <nav aria-label="Rodapé">
          {items.map(([label, href]) =>
            href ? (
              <a href={href} key={label}>
                {label}
              </a>
            ) : (
              <span key={label}>{label}</span>
            ),
          )}
        </nav>
        <Text variant="body-sm" tone="secondary">
          App e design system benquerer: segurança por design em cada tela.
        </Text>
      </div>
    </footer>
  );
}
