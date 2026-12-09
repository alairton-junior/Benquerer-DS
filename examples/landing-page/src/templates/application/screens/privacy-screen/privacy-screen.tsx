import { Badge, Button, Chip, Text, Checkbox, MenuItem } from 'benquerer-ds';
import { Ban, BellOff, CircleHelp, ShieldCheck } from 'lucide-react';
import { ScreenHeader } from '../../components/screen-header';
import { useState } from 'react';
import type { MouseEventHandler } from 'react';
import styles from './privacy-screen.module.css';
import screenLayout from '../../screen-layout.module.css';

export interface PrivacyPreferences {
  approvedComments: boolean;
  pauseReminders: boolean;
  quietAtNight: boolean;
}

export function PrivacyScreen({
  preferences,
  blocked,
  mutedAccounts,
  restricted,
  onBack,
  onSave,
  onData,
  onUnblock,
  onUnmute,
  onUnrestrict,
}: {
  preferences: PrivacyPreferences;
  blocked: ReadonlySet<string>;
  mutedAccounts: ReadonlySet<string>;
  restricted: ReadonlySet<string>;
  onBack: () => void;
  onSave: (preferences: PrivacyPreferences) => void;
  onData: MouseEventHandler<HTMLButtonElement>;
  onUnblock: (author: string) => void;
  onUnmute: (author: string) => void;
  onUnrestrict: (author: string) => void;
}) {
  const [draft, setDraft] = useState(preferences);

  return (
    <section className={`${screenLayout.view} ${styles.privacy}`}>
      <ScreenHeader title="Privacidade e segurança" onBack={onBack} />
      <form
        className={`${screenLayout.simple} ${styles.preferencesForm}`}
        onSubmit={(event) => {
          event.preventDefault();
          onSave(draft);
        }}
      >
        <Badge color="info">Proteções da faixa de 12 a 15 anos</Badge>
        <section className={styles.preferenceGroup}>
          <Text as="h2" variant="label-sm" tone="secondary">
            Quem pode ver e falar com você
          </Text>
          <div className={styles.preference}>
            <div>
              <Text as="h3" variant="label-lg">
                Perfil privado
              </Text>
              <Text variant="body-sm" tone="secondary">
                Definido junto com seu responsável.
              </Text>
            </div>
            <Badge color="neutral">Protegido</Badge>
          </div>
          <div className={styles.preference}>
            <div>
              <Text as="h3" variant="label-lg">
                Mensagens de desconhecidos
              </Text>
              <Text variant="body-sm" tone="secondary">
                Bloqueadas até os 16 anos.
              </Text>
            </div>
            <Badge color="neutral">Bloqueado</Badge>
          </div>
          <div
            className={styles.preferenceChoice}
            role="group"
            aria-labelledby="comment-setting"
          >
            <Text as="h3" variant="label-lg" id="comment-setting">
              Quem pode comentar nos seus vídeos
            </Text>
            <div className={screenLayout.profileTabs}>
              <Chip
                type="filter"
                pressed={draft.approvedComments}
                onPressedChange={() =>
                  setDraft({ ...draft, approvedComments: true })
                }
              >
                Seguidores aprovados
              </Chip>
              <Chip
                type="filter"
                pressed={!draft.approvedComments}
                onPressedChange={() =>
                  setDraft({ ...draft, approvedComments: false })
                }
              >
                Ninguém
              </Chip>
            </div>
          </div>
        </section>
        <section className={styles.preferenceGroup}>
          <Text as="h2" variant="label-sm" tone="secondary">
            Seu tempo
          </Text>
          <Checkbox
            label="Lembrete de pausa"
            description="Ao fim do bloco você decide se continua."
            checked={draft.pauseReminders}
            onCheckedChange={(value) =>
              setDraft({ ...draft, pauseReminders: value === true })
            }
          />
          <Checkbox
            label="Silêncio à noite, das 22h às 7h"
            description="Sem notificações nesse horário."
            checked={draft.quietAtNight}
            onCheckedChange={(value) =>
              setDraft({ ...draft, quietAtNight: value === true })
            }
          />
        </section>
        <section className={styles.preferenceGroup}>
          <Text as="h2" variant="label-sm" tone="secondary">
            Sua conta
          </Text>
          <MenuItem icon={<CircleHelp />} hasChevron onClick={onData}>
            Ver dados usados nas recomendações
          </MenuItem>
          {[...blocked].map((author) => (
            <MenuItem
              key={author}
              icon={<Ban />}
              onClick={() => onUnblock(author)}
            >
              Desbloquear {author}
            </MenuItem>
          ))}
          {[...mutedAccounts].map((author) => (
            <MenuItem
              key={author}
              icon={<BellOff />}
              onClick={() => onUnmute(author)}
            >
              Reativar {author}
            </MenuItem>
          ))}
          {[...restricted].map((author) => (
            <MenuItem
              key={author}
              icon={<ShieldCheck />}
              onClick={() => onUnrestrict(author)}
            >
              Remover restrição de {author}
            </MenuItem>
          ))}
        </section>
        <Button type="submit">Salvar preferências</Button>
      </form>
    </section>
  );
}
