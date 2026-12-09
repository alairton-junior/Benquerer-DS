import { IconButton, Logo, Text } from 'benquerer-ds';
import { ArrowDown, Moon, Sun } from 'lucide-react';
import { AssetImage } from '../../../../components/asset-image';
import type { Theme } from '../../../../hooks/use-theme';
import layout from '../../delivery-page.module.css';
import styles from './delivery-hero.module.css';

export function DeliveryHero({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <section className={styles.hero} aria-labelledby="delivery-title">
      <div className={styles.shapes} aria-hidden="true">
        <AssetImage name="delivery/hero-lilas.svg" className={styles.lilac} />
        <AssetImage name="delivery/hero-aqua.svg" className={styles.aqua} />
        <AssetImage
          name="delivery/hero-laranja.svg"
          className={styles.orange}
        />
        <AssetImage name="delivery/hero-lima.svg" className={styles.lime} />
      </div>
      <div className={layout.container}>
        <div className={styles.toolbar}>
          <a
            href={`./?theme=${theme}`}
            aria-label="Benquerer, voltar à landing page"
          >
            <Logo color="white" size="sm" decorative />
          </a>
          <IconButton
            emphasis="secondary"
            size="sm"
            aria-label="Modo escuro"
            toggled={theme === 'dark'}
            icon={theme === 'dark' ? <Sun /> : <Moon />}
            onClick={onToggleTheme}
          />
        </div>
        <div className={styles.copy}>
          <Text variant="label-lg" tone="inherit">
            From Figma to Code, powered by AI
          </Text>
          <Text as="h1" variant="display-md" tone="inherit" id="delivery-title">
            Entrega do desafio
          </Text>
          <Text variant="body-lg" tone="inherit">
            O desafio é transformar um design system do Figma em código
            funcional e documentado, usando IA de forma estratégica e cuidando
            da acessibilidade e da correspondência entre design e código.
          </Text>
          <Text tone="inherit">
            Nossa resposta é o Benquerer, um design system que incorpora
            segurança desde a concepção. A aplicação de vídeos curtos demonstra
            um feed que termina, ações de proteção à mão e um aviso para revisar
            comentários antes de publicar.
          </Text>
          <a className={styles.cta} href="#entregaveis">
            Ver entregáveis <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
