import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { TextField } from './TextField';

const meta = {
  title: 'Components/Text Field',
  component: TextField,
  args: {
    label: 'E-mail',
    type: 'email',
    placeholder: 'nome@exemplo.com',
    helperText: 'Use um endereço ao qual você tem acesso.',
  },
  decorators: [
    (Story) => (
      <div
        style={{
          inlineSize: 'min(414px, calc(100vw - var(--benquerer-space-12)))',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};
export const Filled: Story = { args: { defaultValue: 'ana@exemplo.com' } };
export const Error: Story = {
  args: { errorMessage: 'Informe um e-mail no formato nome@exemplo.com.' },
};
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = {
  args: {
    readOnly: true,
    defaultValue: 'ana@exemplo.com',
    helperText: 'Somente leitura.',
  },
};
