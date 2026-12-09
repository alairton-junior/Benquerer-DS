import { Chip, Text } from 'benquerer-ds';
import {
  CircleQuestionMark,
  MessageCircle,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { AssetImage } from '../../../../components/asset-image';
import { protections } from './content';
import type { Theme } from '../../../../hooks/use-theme';
import styles from './protection-section.module.css';
import layout from '../../landing-page.module.css';

const protectionIcons = [Timer, ShieldCheck, MessageCircle, CircleQuestionMark];

export function ProtectionSection({ theme }: { theme: Theme }) {
  return (
    <section
      id="como-protegemos"
      tabIndex={-1}
      className={`${layout.section} ${layout.surface}`}
      aria-labelledby="protection-title"
    >
      {theme === 'dark' && (
        <AssetImage
          name="landing-page/protection/protectionPurpleDark.svg"
          className={styles.protectionPurple}
        />
      )}
      <div className={`${layout.container} ${layout.sectionStack}`}>
        <Text as="h2" id="protection-title" variant="heading-h2">
          Como o benquerer protege você
        </Text>
        <div className={styles.fourColumns}>
          {protections.map((protection, index) => {
            const Icon = protectionIcons[index];
            return (
              <article key={protection.title} className={styles.protectionCard}>
                <span className={layout.iconTile}>
                  <Icon size={28} aria-hidden="true" />
                </span>
                <Text as="h3" variant="heading-h4">
                  {protection.title}
                </Text>
                <Text tone="secondary">{protection.description}</Text>
                <Chip className={styles.protectionTag}>{protection.tag}</Chip>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
