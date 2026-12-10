import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  tags: ['autodocs'],
  component: Card,
  args: {
    href: '#video',
    title: 'Bolo de caneca em 3 minutos',
    author: '@plural.cozinha',
    avatar: { initials: 'PC' },
    duration: '0:45',
    durationLabel: '45 segundos',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Apresenta um vídeo em um único link. A variante thumbnail exibe a capa e a duração nas grades de perfil.',
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Video: Story = {};
export const Thumbnail: Story = {
  args: {
    type: 'thumbnail',
    author: undefined,
    avatar: undefined,
    status: 'Rascunho',
  },
};
export const Sensitive: Story = { args: { sensitive: true } };
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};
