import { Button, Dialog } from 'benquerer-ds';
import { links } from '../../../config/links';
import { ActionLink } from './action-link';

export function DownloadAction({ size = 'lg' }: { size?: 'md' | 'lg' }) {
  if (links.download) {
    return (
      <ActionLink href={links.download} size={size} variant="surface">
        Baixar o app
      </ActionLink>
    );
  }

  return (
    <Dialog
      trigger={
        <Button size={size} color="neutral" variant="surface">
          Baixar o app
        </Button>
      }
      eyebrow="Benquerer"
      title="Baixar o app"
      description="O link de download do aplicativo ainda não está disponível."
      primaryAction={{ children: 'Entendi' }}
    />
  );
}
