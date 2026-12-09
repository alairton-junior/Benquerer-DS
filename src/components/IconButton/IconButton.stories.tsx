import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { Heart } from 'lucide-react';
import { IconButton } from './IconButton';

const variants = ['primary', 'secondary', 'tertiary'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const meta = {
  title: 'Components/Icon Button',
  component: IconButton,
  args: {
    'aria-label': 'Adicionar aos favoritos',
    disabled: false,
    icon: <Heart />,
  },
  argTypes: {
    icon: { control: false },
    'aria-label': {
      control: 'text',
      description: 'Nome acessível que descreve a ação.',
    },
    emphasis: { control: 'select', options: variants },
    size: { control: 'radio', options: sizes },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};

export const VariantsAndSizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--benquerer-space-2)' }}>
      {variants.map((variant) => (
        <div
          key={variant}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {sizes.map((size) => (
            <IconButton key={size} {...args} emphasis={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };
