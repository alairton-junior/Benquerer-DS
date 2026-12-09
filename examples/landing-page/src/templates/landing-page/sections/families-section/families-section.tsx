import { Alert, Button, Dialog, Text } from 'benquerer-ds';
import { links } from '../../../../config/links';
import { ActionLink } from '../../components/action-link';
import styles from './families-section.module.css';
import layout from '../../landing-page.module.css';

export function FamiliesSection() {
  return (
    <section
      id="para-familias"
      className={layout.section}
      aria-labelledby="families-title"
    >
      <div className={`${layout.container} ${styles.familiesLayout}`}>
        <div className={layout.sectionCopy}>
          <Text as="h2" id="families-title" variant="heading-h2">
            Para famílias e responsáveis
          </Text>
          <Text variant="body-lg" tone="secondary">
            Você acompanha sem vigiar: vê as proteções ativas, combina o tempo
            de uso e recebe ajuda quando precisar. A conversa continua sendo com
            o seu filho, não com o app.
          </Text>
          <div>
            {links.familyGuide ? (
              <ActionLink href={links.familyGuide} variant="outline">
                Guia para responsáveis
              </ActionLink>
            ) : (
              <Dialog
                trigger={
                  <Button size="lg" variant="outline" color="neutral">
                    Guia para responsáveis
                  </Button>
                }
                eyebrow="Para famílias"
                title="Guia para responsáveis"
                description="O link do guia ainda não está disponível."
                primaryAction={{ children: 'Entendi' }}
              />
            )}
          </div>
        </div>
        <div className={styles.familyAlerts}>
          <Alert
            tone="protection"
            title="A conta da Lia está protegida"
            message="Perfil privado, mensagens de desconhecidos desligadas e pausa a cada 30 minutos."
            actionLabel="Ver proteções"
            onAction={() => document.getElementById('para-cada-idade')?.focus()}
          />
          <Alert
            tone="care"
            title="Você não está sozinho"
            message={
              <>
                Se algo machucou você ou alguém da família, fale com o CVV:{' '}
                <a href="tel:+55188?oai_link_source=model_response_hotline">
                  188
                </a>
                , 24 horas e gratuito.
              </>
            }
            actionLabel="Ver mais apoio"
            onAction={() =>
              window.location.assign(
                'https://www.cvv.org.br/?oai_link_source=model_response_hotline',
              )
            }
          />
        </div>
      </div>
    </section>
  );
}
