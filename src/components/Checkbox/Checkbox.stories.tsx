import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  component: Checkbox,
  args: {
    label: 'Receber atualizações',
    description: 'Avisos sobre os eventos que você segue.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'O estado indeterminado representa seleção parcial. Passe `errorMessage` para vincular o erro ao controle.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = {
  args: { defaultChecked: 'indeterminate' },
};
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = {
  args: {
    label: 'Li os termos',
    required: true,
    errorMessage: 'Você precisa aceitar para continuar.',
  },
};
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};
