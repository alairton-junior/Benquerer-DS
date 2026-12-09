import { Text } from 'benquerer-ds';
import { Check } from 'lucide-react';
import { AssetImage } from '../../../../components/asset-image';
import { ageGroups } from './content';
import styles from './age-groups-section.module.css';
import layout from '../../landing-page.module.css';

export function AgeGroupsSection() {
  return (
    <section
      id="para-cada-idade"
      tabIndex={-1}
      className={`${layout.section} ${layout.surface}`}
      aria-labelledby="age-title"
    >
      <AssetImage
        name="landing-page/age/ageGreen.svg"
        className={styles.ageGreen}
      />
      <AssetImage
        name="landing-page/age/ageOrange.svg"
        className={styles.ageOrange}
      />
      <div className={`${layout.container} ${layout.sectionStack}`}>
        <Text as="h2" id="age-title" variant="heading-h2">
          Proteção que cresce com você
        </Text>
        <div className={layout.threeColumns}>
          {ageGroups.map((group) => (
            <article
              key={group.range}
              className={styles.ageCard}
              data-tone={group.tone}
            >
              <Text
                variant="label-sm"
                tone="inherit"
                className={styles.ageRange}
              >
                {group.range}
              </Text>
              <Text as="h3" variant="heading-h4" tone="inherit">
                {group.title}
              </Text>
              <ul className={layout.effectList}>
                {group.rules.map((rule) => (
                  <li key={rule}>
                    <Check size={16} aria-hidden="true" />
                    <Text as="span" tone="inherit">
                      {rule}
                    </Text>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
