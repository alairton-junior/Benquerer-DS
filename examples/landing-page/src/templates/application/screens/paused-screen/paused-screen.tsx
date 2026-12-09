import { Button, Text } from 'benquerer-ds';
import screenLayout from '../../screen-layout.module.css';

export function PauseScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <section className={screenLayout.simple}>
      <Text as="h1" variant="title-lg">
        Pausa no feed
      </Text>
      <Button variant="surface" onClick={onContinue}>
        Voltar ao início
      </Button>
    </section>
  );
}
