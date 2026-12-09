import { Badge, Text } from 'benquerer-ds';
import { AssetImage } from '../../../../components/asset-image';
import { ActionLink } from '../../components/action-link';
import { DownloadAction } from '../../components/download-action';
import { FeedPreview } from './feed-preview';
import type { Theme } from '../../../../hooks/use-theme';
import styles from './hero-section.module.css';
import layout from '../../landing-page.module.css';

export function HeroSection({ theme }: { theme: Theme }) {
  return (
    <div className={styles.hero}>
      <AssetImage
        name="landing-page/hero/heroStar.svg"
        className={styles.heroStar}
      />
      <AssetImage
        name="landing-page/hero/heroGreen.svg"
        className={styles.heroGreen}
      />
      <AssetImage
        name="landing-page/hero/heroCoral.svg"
        className={styles.heroCoral}
      />
      <AssetImage
        name="landing-page/hero/heroAqua.svg"
        className={styles.heroAqua}
      />
      <AssetImage
        name="landing-page/hero/heroPurple.svg"
        className={styles.heroPurple}
      />
      <section
        className={`${layout.container} ${styles.heroLayout}`}
        aria-labelledby="titulo"
      >
        <div className={styles.heroCopy}>
          <Badge color="info">Segurança por design · ECA Digital</Badge>
          <Text
            as="h1"
            variant="display-lg"
            tone="inherit"
            id="titulo"
            className={styles.heroTitle}
          >
            <span>Vídeos curtos,</span> <span>feitos com</span>{' '}
            <span>bem-querer.</span>
          </Text>
          <Text variant="body-lg" tone="inherit">
            O benquerer é uma plataforma de vídeos curtos segura, que respeita o
            seu tempo e a sua autonomia. O feed tem fim, a recomendação se
            explica e se proteger leva um toque.
          </Text>
          <div className={layout.actionRow}>
            <ActionLink
              href={`./aplicacao.html?theme=${theme}`}
              variant="on-brand"
            >
              Testar a aplicação
            </ActionLink>
            <DownloadAction />
            <ActionLink href="#design-system" variant="outline-neutral">
              Conheça o benquerer
            </ActionLink>
          </div>
          <Text variant="body-sm" tone="inherit">
            Classificação indicativa 12+. Contas de 12 a 15 anos vinculadas a um
            responsável.
          </Text>
        </div>
        <FeedPreview />
      </section>
    </div>
  );
}
