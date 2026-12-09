import { Text } from 'benquerer-ds';
import { useTheme } from '../../hooks/use-theme';
import { designAndCodeLinks, getExperienceLinks } from './content';
import { DeliverablesSection } from './sections/deliverables-section/deliverables-section';
import { DeliveryHero } from './sections/delivery-hero/delivery-hero';
import styles from './delivery-page.module.css';

export function DeliveryPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.page} data-benquerer-theme={theme}>
      <a className={styles.skipLink} href="#entregaveis">
        Ir para os entregáveis
      </a>
      <main>
        <DeliveryHero theme={theme} onToggleTheme={toggleTheme} />
        <div className={styles.resources}>
          <DeliverablesSection
            id="entregaveis"
            title="Entregáveis"
            links={getExperienceLinks(theme)}
            featured
          />
          <DeliverablesSection
            id="materiais"
            title="Design, código e documentação"
            links={designAndCodeLinks}
          />
        </div>
      </main>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <Text as="h2" variant="title-sm">
            Equipe Benquerer
          </Text>
          <Text variant="body-sm" tone="secondary">
            Mariana Rangel e Castro, design. Alairton Pascoal, desenvolvimento.
          </Text>
        </div>
      </footer>
    </div>
  );
}
