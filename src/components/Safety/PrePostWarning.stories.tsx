import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from '../Button/Button';
import { PrePostWarning } from './PrePostWarning';

const meta = {
  title: 'Safety/Pre-post Warning',
  tags: ['autodocs'],
  component: PrePostWarning,
  args: {
    trigger: <Button>Publicar comentário</Button>,
    type: 'offensiveLanguage',
    excerpt: (
      <>
        Você é <mark>ridículo</mark>, ninguém aguenta seus vídeos.
      </>
    ),
    onEdit: fn(),
    onPublishAnyway: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Mostra o trecho a revisar, explica o motivo e dá foco a Editar. A decisão de publicar fica com a pessoa.',
      },
    },
  },
} satisfies Meta<typeof PrePostWarning>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OffensiveLanguage: Story = {};
export const PersonalData: Story = {
  args: {
    type: 'personalData',
    excerpt: (
      <>
        Me chama no <mark>meu telefone</mark>, eu estudo na{' '}
        <mark>Escola Alfa</mark>.
      </>
    ),
  },
};
