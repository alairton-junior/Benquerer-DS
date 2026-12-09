import { Button, Text } from 'benquerer-ds';
import { Ban, Check, CircleQuestionMark, Timer } from 'lucide-react';
import styles from './practice-section.module.css';
import layout from '../../landing-page.module.css';

const blockEffects = [
  'Ela não poderá ver seus vídeos nem falar com você.',
  'Ela não será avisada.',
  'Você pode desbloquear quando quiser.',
];

export function SafetyDemonstrations() {
  return (
    <div className={layout.threeColumns}>
      <figure className={styles.demoFigure}>
        <div className={styles.demoFrame}>
          <div className={`${styles.demoPanel} ${styles.pausePanel}`}>
            <Timer size={28} aria-hidden="true" />
            <Text as="span" variant="label-sm" tone="inherit">
              VOCÊ VIU TUDO
            </Text>
            <Text as="h3" variant="title-md" tone="inherit">
              Você viu 12 de 12
            </Text>
            <Text tone="inherit">
              Esses são os vídeos de hoje das contas que você segue.
            </Text>
            <div className={styles.demoActions}>
              <Button size="sm" variant="outline" color="neutral" disabled>
                Sair por agora
              </Button>
              <Button size="sm" variant="outline" color="neutral" disabled>
                Ver mais vídeos
              </Button>
            </div>
          </div>
        </div>
        <figcaption className={styles.figureCaption}>
          <Text as="span" variant="body-sm" tone="secondary">
            Fim do bloco: duas saídas com o mesmo peso.
          </Text>
        </figcaption>
      </figure>
      <figure className={styles.demoFigure}>
        <div className={styles.demoFrame}>
          <div className={styles.demoPanel}>
            <div className={styles.demoEyebrow}>
              <CircleQuestionMark size={20} aria-hidden="true" />
              <Text as="span" variant="label-sm" tone="inherit">
                Antes de publicar
              </Text>
            </div>
            <Text as="h3" variant="title-md">
              Quer revisar o comentário?
            </Text>
            <Text variant="body-sm" className={styles.excerpt}>
              Você é <mark>ridículo</mark>, ninguém aguenta seus vídeos
            </Text>
            <Text variant="body-sm" tone="secondary">
              Algumas palavras podem magoar. A decisão de publicar é sua.
            </Text>
            <div className={styles.demoActions}>
              <Button size="sm" variant="outline" color="neutral" disabled>
                Publicar mesmo assim
              </Button>
              <Button size="sm" disabled>
                Editar
              </Button>
            </div>
          </div>
        </div>
        <figcaption className={styles.figureCaption}>
          <Text as="span" variant="body-sm" tone="secondary">
            Aviso antes de publicar: revisar, sem punir.
          </Text>
        </figcaption>
      </figure>
      <figure className={styles.demoFigure}>
        <div className={styles.demoFrame}>
          <div className={styles.demoPanel}>
            <span className={styles.demoIcon}>
              <Ban size={22} aria-hidden="true" />
            </span>
            <Text as="h3" variant="title-md">
              Bloquear @ana.lu?
            </Text>
            <ul className={layout.effectList}>
              {blockEffects.map((effect) => (
                <li key={effect}>
                  <Check size={16} aria-hidden="true" />
                  <Text as="span" variant="body-sm" tone="secondary">
                    {effect}
                  </Text>
                </li>
              ))}
            </ul>
            <div className={styles.demoActions}>
              <Button size="sm" variant="outline" color="neutral" disabled>
                Cancelar
              </Button>
              <Button size="sm" disabled>
                Bloquear
              </Button>
            </div>
          </div>
        </div>
        <figcaption className={styles.figureCaption}>
          <Text as="span" variant="body-sm" tone="secondary">
            Bloquear: diz o que muda e que a pessoa não será avisada.
          </Text>
        </figcaption>
      </figure>
    </div>
  );
}
