import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Toast, ToastProvider } from './Toast';
import type { ToastProps } from './Toast';

function ToastExample({ variant, children }: ToastProps) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const action =
    variant === 'protection'
      ? {
          label: 'Desfazer',
          altText: 'Desfaça o bloqueio nas configurações de privacidade.',
          onClick: () => setFeedback('Bloqueio desfeito.'),
        }
      : variant === 'error'
        ? {
            label: 'Tentar de novo',
            altText: 'Volte ao formulário para tentar enviar novamente.',
            onClick: () => setFeedback('Envio concluído.'),
          }
        : undefined;

  return (
    <ToastProvider>
      <Button
        onClick={() => {
          setFeedback('');
          setOpen(true);
        }}
      >
        Mostrar notificação
      </Button>
      <Toast
        open={open}
        onOpenChange={setOpen}
        variant={variant}
        action={action}
      >
        {children}
      </Toast>
      {feedback && <span role="status">{feedback}</span>}
    </ToastProvider>
  );
}

const meta = {
  title: 'Components/Toast',
  component: Toast,
  render: (args) => <ToastExample {...args} />,
  args: { children: 'Seu lembrete de pausa agora é a cada 45 minutos.' },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = { args: { variant: 'info' } };
export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Vídeo publicado para seguidores aprovados.',
  },
};
export const Protection: Story = {
  args: {
    variant: 'protection',
    children: '@ana.lu foi bloqueada. Ela não será avisada.',
  },
};
export const Error: Story = {
  args: { variant: 'error', children: 'Não foi possível enviar.' },
};
