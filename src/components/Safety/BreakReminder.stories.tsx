import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from '../Button/Button';

import { BreakReminder } from './BreakReminder';

const meta = {
  title: 'Safety/Break Reminder',
  tags: ['autodocs'],
  component: BreakReminder,
  args: { watched: 12, total: 12, onLeave: fn(), onContinue: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Ao fim do bloco, mostra o progresso com ações de peso semelhante. A aplicação controla a reprodução.',
      },
    },
  },
} satisfies Meta<typeof BreakReminder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EndOfBlock: Story = {};

export const Dialog: Story = {
  args: {
    presentation: 'dialog',
    watched: 1,
    total: 1,
    trigger: <Button variant="surface">Ver resumo do bloco</Button>,
  },
};
