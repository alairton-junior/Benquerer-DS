import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from '../Button/Button';
import { ProtectionConfirmation } from './ProtectionConfirmation';

const meta = {
  title: 'Safety/Protection Confirmation',
  tags: ['autodocs'],
  component: ProtectionConfirmation,
  args: {
    action: 'block',
    target: '@ana.lu',
    consequences: [
      'Essa pessoa não poderá ver seus vídeos nem falar com você.',
      'Ela não será avisada.',
      'Você pode desbloquear quando quiser.',
    ],
    onConfirm: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Explica os efeitos da ação antes de pedir confirmação. Abra a partir do menu de proteção e informe o resultado após confirmação.',
      },
    },
  },
} satisfies Meta<typeof ProtectionConfirmation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Block: Story = {
  args: { trigger: <Button>Bloquear conta</Button> },
};
export const Mute: Story = {
  args: {
    action: 'mute',
    trigger: <Button>Silenciar conta</Button>,
    consequences: [
      'Você deixa de ver os vídeos e comentários dessa pessoa.',
      'Ela continua podendo ver os seus.',
      'Ela não será avisada.',
    ],
  },
};
export const Restrict: Story = {
  args: {
    action: 'restrict',
    trigger: <Button>Restringir conta</Button>,
    consequences: [
      'Os comentários dessa pessoa só aparecem depois que você aprovar.',
      'Ela não saberá que foi restringida.',
    ],
  },
};
