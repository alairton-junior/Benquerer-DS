import { Text } from 'benquerer-ds';
import { AssetImage } from '../../../../components/asset-image';
import { SafetyDemonstrations } from './safety-demonstrations';
import styles from './practice-section.module.css';
import layout from '../../landing-page.module.css';

export function PracticeSection() {
  return (
    <section
      id="veja-na-pratica"
      tabIndex={-1}
      className={layout.section}
      aria-labelledby="practice-title"
    >
      <AssetImage
        name="landing-page/practice/practiceAqua.svg"
        className={styles.practiceAqua}
      />
      <div
        className={`${layout.container} ${layout.sectionStack} ${styles.practiceContent}`}
      >
        <Text as="h2" id="practice-title" variant="heading-h2">
          Veja na prática
        </Text>
        <Text tone="secondary">
          Exemplos visuais dos componentes, como aparecem no app.
        </Text>
        <SafetyDemonstrations />
      </div>
    </section>
  );
}
