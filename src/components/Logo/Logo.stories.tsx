import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = {
  title: 'Components/Logo',
  component: Logo,
  args: { format: 'full', size: 'md', color: 'brand' },
  argTypes: {
    format: { control: 'radio', options: ['full', 'reduced'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    color: { control: 'select', options: ['brand', 'navy', 'orange', 'white'] },
    mode: {
      control: 'radio',
      options: ['light', 'dark'],
      description: 'Por padrão, segue o tema da prévia.',
    },
    decorative: { control: 'boolean' },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Formats: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 'var(--benquerer-space-6)',
      }}
    >
      <Logo {...args} format="full" />
      <Logo {...args} format="reduced" />
    </div>
  ),
};
