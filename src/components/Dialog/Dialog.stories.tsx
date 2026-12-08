import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Dialog } from './Dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: {
    trigger: <Button>Abrir diálogo</Button>,
    eyebrow: 'Privacidade',
    title: 'Usar seu histórico para recomendar vídeos?',
    description:
      'Vamos usar os vídeos que você assistiu para sugerir outros parecidos. O app funciona igual se você recusar, e dá para mudar depois.',
    primaryAction: { children: 'Sim, usar' },
    secondaryAction: { children: 'Não, obrigado' },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Consent: Story = { args: { variant: 'consent' } };

export const Confirmation: Story = {
  args: {
    variant: 'confirmation',
    eyebrow: 'Conta',
    title: 'Sair da conta?',
    description: 'Você pode entrar de novo quando quiser.',
    primaryAction: { children: 'Sair' },
    secondaryAction: { children: 'Cancelar' },
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    eyebrow: 'Conta',
    title: 'Excluir sua conta?',
    description:
      'Seus vídeos, comentários e dados serão apagados em 30 dias. Até lá, você pode voltar atrás entrando na conta.',
    primaryAction: { children: 'Excluir conta' },
    secondaryAction: { children: 'Cancelar' },
  },
};

export const Informative: Story = {
  args: {
    variant: 'informative',
    eyebrow: 'Segurança',
    title: 'Seu perfil é privado',
    description:
      'Só quem você aprovar verá seus vídeos. Você pode mudar isso em Privacidade e segurança.',
    primaryAction: { children: 'Entendi' },
    secondaryAction: undefined,
  },
};
