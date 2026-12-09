import { Badge, Button, Text, TextArea } from 'benquerer-ds';
import { ScreenHeader } from '../../components/screen-header';
import screenLayout from '../../screen-layout.module.css';

export function CreateScreen({
  draft,
  drafts,
  onDraft,
  onSave,
}: {
  draft: string;
  drafts: readonly string[];
  onDraft: (value: string) => void;
  onSave: (value: string) => void;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader title="Criar" />
      <form
        className={screenLayout.simple}
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) return;
          onSave(draft.trim());
        }}
      >
        <div>
          <Badge color="info">Em desenvolvimento</Badge>
        </div>
        <TextArea
          label="Descrição do seu rascunho"
          value={draft}
          onChange={(event) => onDraft(event.target.value)}
        />
        <Button type="submit" disabled={!draft.trim()}>
          Salvar rascunho
        </Button>
        {drafts.length > 0 && (
          <ul className={screenLayout.activity}>
            {drafts.map((item, index) => (
              <li key={index}>
                <Text>{item}</Text>
              </li>
            ))}
          </ul>
        )}
      </form>
    </section>
  );
}
