import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from '../Button/Button';
import { WhyAmISeeingThis } from './WhyAmISeeingThis';

const meta = {
  title: 'Safety/Why Am I Seeing This',
  tags: ['autodocs'],
  component: WhyAmISeeingThis,
  args: {
    trigger: <Button>Por que estou vendo isso?</Button>,
    reasons: [
      { kind: 'following', text: 'Você segue @plural.cozinha' },
      {
        kind: 'activity',
        text: 'Você assistiu a vídeos parecidos sobre receitas',
      },
      { kind: 'trending', text: 'Este vídeo está em alta no Brasil' },
    ],
    onShowLess: fn(),
    onUseUnpersonalizedFeed: fn(),
    onViewData: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Apresenta os motivos reais da recomendação e as ações que a pessoa pode tomar sobre o feed.',
      },
    },
  },
} satisfies Meta<typeof WhyAmISeeingThis>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recommended: Story = {};
