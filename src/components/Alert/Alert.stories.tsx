import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Alert } from './Alert';

const meta = {
  title: 'Components/Alert',
  tags: ['autodocs'],
  component: Alert,
  args: {
    title: 'Configurações de privacidade',
    message: 'Confira quem pode ver as suas publicações.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Alerta persistente para informação, confirmação, risco ou cuidado. Use `announce` quando o conteúdo for atualizado dinamicamente.',
      },
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: { tone: 'info', actionLabel: 'Ver detalhes', onAction: fn() },
};
export const Success: Story = {
  args: { tone: 'success', title: 'Alterações salvas' },
};
export const Warning: Story = {
  args: { tone: 'warning', title: 'Revise antes de continuar' },
};
export const Error: Story = {
  args: {
    tone: 'error',
    title: 'Não foi possível salvar',
    message: 'Confira sua conexão e tente novamente.',
    actionLabel: 'Tentar de novo',
    onAction: fn(),
    announce: 'assertive',
  },
};
export const Protection: Story = {
  args: { tone: 'protection', title: 'Seu perfil é privado' },
};
export const Care: Story = {
  args: { tone: 'care', title: 'Que tal fazer uma pausa?' },
};
