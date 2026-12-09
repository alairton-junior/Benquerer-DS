import { Badge, Text } from 'benquerer-ds';
import { BookOpen, CodeXml } from 'lucide-react';
import { AssetImage } from '../../../../components/asset-image';
import { links } from '../../../../config/links';
import { ActionLink } from '../../components/action-link';
import { people } from './content';
import type { Theme } from '../../../../hooks/use-theme';
import styles from './creators-section.module.css';
import layout from '../../landing-page.module.css';

export function CreatorsSection({ theme }: { theme: Theme }) {
  return (
    <section
      id="quem-criou"
      className={`${layout.section} ${styles.creators} ${layout.surface}`}
      aria-labelledby="creators-title"
    >
      <AssetImage
        name={
          theme === 'dark'
            ? 'landing-page/creators/creatorsCoralDark.svg'
            : 'landing-page/creators/creatorsCoral.svg'
        }
        className={styles.creatorsCoral}
      />
      <AssetImage
        name={
          theme === 'dark'
            ? 'landing-page/creators/creatorsBottomDark.svg'
            : 'landing-page/creators/creatorsBottom.svg'
        }
        className={styles.creatorsBottom}
      />
      <div className={`${layout.container} ${styles.creatorsLayout}`}>
        <div className={layout.sectionCopy}>
          <Text variant="label-sm" tone="inherit" className={layout.eyebrow}>
            Quem criou
          </Text>
          <Text as="h2" id="creators-title" variant="heading-h2">
            Feito com cuidado por duas pessoas.
          </Text>
          <Text variant="body-lg" tone="secondary">
            Desenhamos e programamos o app e o design system benquerer juntos.
            Tudo é aberto: veja cada componente documentado no Storybook e o
            código no GitHub.
          </Text>
          <div className={layout.actionRow}>
            <ActionLink href={links.storybook}>Ver o Storybook</ActionLink>
            <ActionLink href={links.github} variant="outline">
              Código no GitHub
            </ActionLink>
          </div>
          <div className={styles.resourceList}>
            <a href={links.storybook}>
              <BookOpen size={16} aria-hidden="true" />
              benquerer-storybook.vercel.app
            </a>
            <a href={links.github}>
              <CodeXml size={16} aria-hidden="true" />
              github.com/alairton-junior/Benquerer-DS
            </a>
          </div>
        </div>
        <div className={styles.people}>
          {people.map((person) => (
            <article className={styles.person} key={person.name}>
              <div className={styles.portrait} data-role={person.color}>
                <AssetImage name={person.image} loading="lazy" />
              </div>
              <Badge className={styles.personRole} color={person.color}>
                {person.role}
              </Badge>
              <Text as="h3" variant="heading-h4">
                {person.name}
              </Text>
              <Text tone="secondary">{person.description}</Text>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
