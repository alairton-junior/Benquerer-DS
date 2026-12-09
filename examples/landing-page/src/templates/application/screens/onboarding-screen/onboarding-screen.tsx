import { Button, Logo, Text } from 'benquerer-ds';
import { AssetImage } from '../../../../components/asset-image';
import { CreatorCards } from '../../../../components/creator-cards/creator-cards';
import styles from './onboarding-screen.module.css';

export const introduction = [
  {
    label: 'Bem-vindo ao Benquerer',
    title: 'Vídeos curtos, sem armadilhas.',
    text: 'Uma plataforma de vídeos curtos segura por design: o feed tem fim, você pode pausar a reprodução e curtidas não viram placar.',
  },
  {
    label: 'Você no controle',
    title: 'Você decide o que ver e quanto tempo ficar.',
    text: 'Toda recomendação mostra por que apareceu, e o feed não personalizado está a um toque. No fim de cada bloco, uma pausa.',
  },
  {
    label: 'Proteção a um toque',
    title: 'Segurança desde o primeiro toque.',
    text: 'Silenciar, denunciar e bloquear ficam sempre por perto. Contas de 12 a 15 anos começam com proteção máxima e com um responsável.',
  },
  {
    label: 'Quem criou',
    title: 'Feito com cuidado por duas pessoas.',
    text: 'Desenhamos e programamos juntos o app e o design system Benquerer.',
  },
] as const;

export function OnboardingScreen({
  step,
  onNext,
  onSkip,
}: {
  step: number;
  onNext: () => void;
  onSkip: () => void;
}) {
  const { label, title, text } = introduction[step] ?? introduction[0];
  const last = step === introduction.length - 1;
  return (
    <section className={styles.intro} data-team={last || undefined}>
      <div className={styles.introBrand}>
        {[1, 2, 3, 4, 5].map((shape) => (
          <AssetImage
            key={shape}
            name={`application/onboarding/appIntroShape${shape}.svg`}
            className={styles.introShape}
          />
        ))}
        <Logo
          className={styles.introLogo}
          format="full"
          size="sm"
          mode="dark"
          aria-label="Benquerer"
        />
      </div>
      <div className={styles.introCopy}>
        <Text as="p" variant="label-sm" tone="secondary">
          {label}
        </Text>
        <Text as="h1" variant="heading-h3">
          {title}
        </Text>
        <Text tone="secondary">{text}</Text>
        {last && <CreatorCards className={styles.creators} compact />}
        <div
          className={styles.introSteps}
          role="group"
          aria-label={`Etapa ${step + 1} de ${introduction.length}`}
        >
          {introduction.map((item, index) => (
            <span
              aria-hidden="true"
              data-current={index === step}
              key={item.label}
            />
          ))}
        </div>
        <div className={styles.introActions}>
          {!last && (
            <Button variant="ghost" color="neutral" onClick={onSkip}>
              Pular
            </Button>
          )}
          <Button onClick={onNext}>{last ? 'Começar' : 'Próximo'}</Button>
        </div>
      </div>
    </section>
  );
}
