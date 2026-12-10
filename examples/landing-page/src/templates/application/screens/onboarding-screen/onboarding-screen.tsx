import { Button, Logo, Text } from 'benquerer-ds';
import { useState } from 'react';
import { AssetImage } from '../../../../components/asset-image';
import styles from './onboarding-screen.module.css';

const introduction = [
  {
    label: 'Bem-vindo ao Benquerer',
    title: 'Vídeos curtos, sem armadilhas.',
    text: 'Uma plataforma de vídeos curtos segura por design: o feed tem fim, você pode pausar a reprodução e curtidas não viram placar.',
  },
  {
    label: 'Você no controle',
    title: 'Você decide o que ver e quanto tempo ficar.',
    text: 'Toda recomendação mostra por que apareceu, e o feed não personalizado está a um toque.',
  },
  {
    label: 'Proteção a um toque',
    title: 'Segurança desde o primeiro toque.',
    text: 'Silenciar, denunciar e bloquear ficam sempre por perto. Contas de 12 a 15 anos começam com proteção máxima e com um responsável.',
  },
] as const;

function BrandShapes({ className }: { className: string }) {
  return [1, 2, 3, 4, 5].map((shape) => (
    <AssetImage
      key={shape}
      name={`application/onboarding/appIntroShape${shape}.svg`}
      className={className}
    />
  ));
}

export function OnboardingScreen({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const { label, title, text } = introduction[step] ?? introduction[0];
  const last = step === introduction.length - 1;
  const [skipOpening, setSkipOpening] = useState(false);
  const opening = step === 0 && !skipOpening;

  return (
    <section
      className={styles.intro}
      data-opening={opening || undefined}
      onFocusCapture={opening ? () => setSkipOpening(true) : undefined}
    >
      <div className={styles.introBrand}>
        <BrandShapes className={styles.introShape} />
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
            <Button variant="ghost" color="neutral" onClick={onFinish}>
              Pular
            </Button>
          )}
          <Button onClick={last ? onFinish : () => setStep(step + 1)}>
            {last ? 'Começar' : 'Próximo'}
          </Button>
        </div>
      </div>
      {opening && (
        <div className={styles.splash} aria-hidden="true">
          <BrandShapes className={styles.splashShape} />
          <Logo
            className={styles.splashLogo}
            size="sm"
            mode="dark"
            decorative
          />
          <Text className={styles.splashTagline} tone="inherit">
            Uma plataforma de vídeos curtos segura, que respeita o seu tempo e a
            sua autonomia.
          </Text>
        </div>
      )}
    </section>
  );
}
