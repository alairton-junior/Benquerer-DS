import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { IconButton } from './IconButton';

const variants = ['primary', 'secondary', 'tertiary', 'onMedia'] as const;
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
            background:
              variant === 'onMedia'
                ? 'var(--benquerer-color-media-background)'
                : undefined,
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

export const OnMedia: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Use sobre vídeo ou imagem. A ação mantém a área de toque quando alterna entre desmarcada e marcada.',
      },
    },
  },
  render: function MediaToggle() {
    const [toggled, setToggled] = useState(false);
    return (
      <div
        style={{
          background: 'var(--benquerer-color-media-background)',
          padding: 'var(--benquerer-space-4)',
        }}
      >
        <IconButton
          emphasis="onMedia"
          aria-label="Curtir vídeo"
          icon={<Heart fill={toggled ? 'currentColor' : 'none'} />}
          toggled={toggled}
          onClick={() => setToggled(!toggled)}
        />
      </div>
    );
  },
};
