import {
  BreakReminder,
  Button,
  PrePostWarning,
  ProtectionConfirmation,
  Text,
  TextArea,
} from 'benquerer-ds';
import { Ban, Check, CircleQuestionMark } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import styles from './practice-section.module.css';
import layout from '../../landing-page.module.css';

export const blockEffects = [
  'Ela não poderá ver seus vídeos nem falar com você.',
  'Ela não será avisada.',
  'Você pode desbloquear quando quiser.',
] as const;

function CommentDemo() {
  const [draft, setDraft] = useState(
    'Você é ridículo, ninguém aguenta seus vídeos',
  );
  const [editing, setEditing] = useState(false);
  const [result, setResult] = useState('');
  const textarea = useRef<HTMLTextAreaElement>(null);
  const editButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (editing) textarea.current?.focus();
  }, [editing]);

  function finishEditing() {
    setEditing(false);
    requestAnimationFrame(() => editButton.current?.focus());
  }

  const highlighted = 'ridículo';
  const highlightStart = draft.indexOf(highlighted);
  const excerpt =
    highlightStart < 0 ? (
      draft
    ) : (
      <>
        {draft.slice(0, highlightStart)}
        <mark>{highlighted}</mark>
        {draft.slice(highlightStart + highlighted.length)}
      </>
    );

  return (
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
      {editing ? (
        <>
          <TextArea
            ref={textarea}
            label="Comentário de exemplo"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button size="sm" onClick={finishEditing}>
            Ver comentário
          </Button>
        </>
      ) : (
        <>
          <Text variant="body-sm" className={styles.excerpt}>
            {excerpt}
          </Text>
          <Text variant="body-sm" tone="secondary">
            Algumas palavras podem magoar. A decisão de publicar é sua.
          </Text>
          <div className={styles.demoActions}>
            <PrePostWarning
              trigger={
                <Button
                  size="sm"
                  variant="outline"
                  color="neutral"
                  disabled={!draft.trim()}
                >
                  Publicar mesmo assim
                </Button>
              }
              type="offensiveLanguage"
              excerpt={excerpt}
              onEdit={() => setEditing(true)}
              onPublishAnyway={() =>
                setResult(
                  'Simulação concluída. O comentário ficou nesta página.',
                )
              }
            />
            <Button
              ref={editButton}
              size="sm"
              onClick={() => {
                setResult('');
                setEditing(true);
              }}
            >
              Editar
            </Button>
          </div>
        </>
      )}
      <div role="status">
        {result && <Text variant="body-sm">{result}</Text>}
      </div>
    </div>
  );
}

export function SafetyDemonstrations() {
  const [pauseChoice, setPauseChoice] = useState('');
  const [blockChoice, setBlockChoice] = useState('');

  return (
    <div className={layout.threeColumns}>
      <figure className={styles.demoFigure}>
        <div className={styles.demoFrame}>
          <BreakReminder
            watched={12}
            total={12}
            focusOnMount={false}
            message="Esses são os vídeos de hoje das contas que você segue."
            onLeave={() => setPauseChoice('Fim da demonstração do bloco.')}
            onContinue={() =>
              setPauseChoice(
                'Você escolheu abrir um novo bloco na demonstração.',
              )
            }
          />
          <div role="status">
            {pauseChoice && <Text variant="body-sm">{pauseChoice}</Text>}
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
          <CommentDemo />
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
              <Button
                size="sm"
                variant="outline"
                color="neutral"
                onClick={() => setBlockChoice('Bloqueio cancelado.')}
              >
                Cancelar
              </Button>
              <ProtectionConfirmation
                trigger={<Button size="sm">Bloquear</Button>}
                action="block"
                target="@ana.lu"
                consequences={blockEffects}
                onCancel={() => setBlockChoice('Bloqueio cancelado.')}
                onConfirm={() =>
                  setBlockChoice('Bloqueio simulado para @ana.lu.')
                }
              />
            </div>
            <div role="status">
              {blockChoice && <Text variant="body-sm">{blockChoice}</Text>}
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
