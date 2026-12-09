import { useTheme } from '../../hooks/use-theme';
import { SiteHeader } from './components/site-header/site-header';
import { SiteFooter } from './components/site-footer/site-footer';
import { HeroSection } from './sections/hero-section/hero-section';
import { CreatorsSection } from './sections/creators-section/creators-section';
import { DesignSystemSection } from './sections/design-system-section/design-system-section';
import { ProtectionSection } from './sections/protection-section/protection-section';
import { PracticeSection } from './sections/practice-section/practice-section';
import { AgeGroupsSection } from './sections/age-groups-section/age-groups-section';
import { FamiliesSection } from './sections/families-section/families-section';
import { ClosingSection } from './sections/closing-section/closing-section';
import styles from './landing-page.module.css';

export function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div id="inicio" className={styles.page} data-benquerer-theme={theme}>
      <a className={styles.skipLink} href="#conteudo">
        Ir para o conteúdo
      </a>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection theme={theme} />
        <CreatorsSection theme={theme} />
        <DesignSystemSection />
        <ProtectionSection theme={theme} />
        <PracticeSection />
        <AgeGroupsSection />
        <FamiliesSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
