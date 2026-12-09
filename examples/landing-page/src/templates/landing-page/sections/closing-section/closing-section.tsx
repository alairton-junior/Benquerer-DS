import { Text } from 'benquerer-ds';
import { AssetImage } from '../../../../components/asset-image';
import { DownloadAction } from '../../components/download-action';
import styles from './closing-section.module.css';
import layout from '../../landing-page.module.css';

export function ClosingSection() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <AssetImage
        name="landing-page/closing/closingOrange.svg"
        className={styles.closingOrange}
      />
      <AssetImage
        name="landing-page/closing/closingAqua.svg"
        className={styles.closingAqua}
      />
      <AssetImage
        name="landing-page/closing/closingPurple.svg"
        className={styles.closingPurple}
      />
      <div className={`${layout.container} ${styles.closingCopy}`}>
        <Text as="h2" id="closing-title" variant="display-sm" tone="inherit">
          Comece pelo feed que acaba.
        </Text>
        <Text variant="body-lg" tone="inherit">
          Baixe o benquerer e use vídeos curtos do seu jeito, com o nosso design
          system cuidando da segurança por trás de cada tela.
        </Text>
        <DownloadAction />
      </div>
    </section>
  );
}
