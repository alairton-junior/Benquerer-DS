import { Badge, Chip, Text } from 'benquerer-ds';
import { CirclePlay, Globe, HandHeart, Heart, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { AssetImage } from '../../../../components/asset-image';
import { principles } from './content';
import styles from './design-system-section.module.css';
import layout from '../../landing-page.module.css';

const principleIcons = [Globe, ShieldCheck, HandHeart];

export function DesignSystemSection() {
  const [following, setFollowing] = useState(true);
  const [liked, setLiked] = useState(false);

  return (
    <section
      id="design-system"
      className={layout.section}
      aria-labelledby="system-title"
    >
      <AssetImage
        name="landing-page/system/systemOrange.svg"
        className={styles.systemOrange}
      />
      <AssetImage
        name="landing-page/system/systemBottom.svg"
        className={styles.systemBottom}
      />
      <div className={`${layout.container} ${styles.systemLayout}`}>
        <div className={layout.sectionCopy}>
          <Text variant="label-sm" tone="inherit" className={layout.eyebrow}>
            Feito com o design system benquerer
          </Text>
          <Text as="h2" id="system-title" variant="heading-h2">
            A segurança já vem no botão.
          </Text>
          <Text variant="body-lg" tone="secondary">
            Cada tela do app benquerer usa os componentes, tokens e regras do
            design system benquerer, construído com segurança por design. Assim
            a proteção não depende de alguém lembrar: ela está no feed que
            acaba, no curtir sem placar e no aviso antes de comentar.
          </Text>
          <div
            className={styles.componentSamples}
            aria-label="Amostras de componentes"
          >
            <button
              type="button"
              className={styles.sampleLike}
              aria-label="Curtir exemplo"
              aria-pressed={liked}
              onClick={() => setLiked(!liked)}
            >
              <Heart size={24} fill="currentColor" aria-hidden="true" />
            </button>
            <Badge color="warning">Conta supervisionada</Badge>
            <span className={styles.sampleTab}>
              <CirclePlay size={22} aria-hidden="true" />
              Início
            </span>
            <Chip
              type="filter"
              pressed={following}
              onPressedChange={setFollowing}
            >
              Seguidores
            </Chip>
          </div>
        </div>
        <div className={styles.principles}>
          {principles.map((principle, index) => {
            const Icon = principleIcons[index];
            return (
              <article
                key={principle.title}
                className={styles.principle}
                data-tone={principle.tone}
              >
                <span className={layout.iconTile}>
                  <Icon size={28} aria-hidden="true" />
                </span>
                <div>
                  <Text as="h3" variant="title-md" tone="inherit">
                    {principle.title}
                  </Text>
                  <Text tone="inherit">{principle.description}</Text>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
