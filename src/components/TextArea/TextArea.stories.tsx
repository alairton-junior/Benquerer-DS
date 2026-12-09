import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { TextArea } from './TextArea';

const meta = {
  title: 'Components/Text Area',
  component: TextArea,
  args: {
    label: 'Informações adicionais (opcional)',
    placeholder: 'Descreva o que aconteceu',
    helperText: 'Não inclua senhas ou dados de terceiros.',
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
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};
export const Filled: Story = {
  args: { defaultValue: 'Recebi uma mensagem indesejada.' },
};
export const Error: Story = {
  args: { errorMessage: 'Descreva o que aconteceu.' },
};
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = {
  args: {
    readOnly: true,
    defaultValue: 'Recebi uma mensagem indesejada.',
    helperText: 'Somente leitura.',
  },
};
