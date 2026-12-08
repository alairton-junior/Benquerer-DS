import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';
import photo from './avatar-example.jpg';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const contents = ['image', 'initials', 'fallback'] as const;
const statuses = ['online', 'away', 'busy', 'offline'] as const;
const row = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--benquerer-space-4)',
  flexWrap: 'wrap',
} as const;

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: {
    name: 'Ana Lima',
    src: photo,
    size: 'md',
    content: 'image',
    status: 'online',
    showStatus: false,
  },
  argTypes: {
    size: { control: 'radio', options: [...sizes] },
    content: { control: 'radio', options: [...contents] },
    status: { control: 'select', options: [...statuses] },
    showStatus: { control: 'boolean' },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <Avatar {...args} key={size} size={size} content="initials" />
      ))}
    </div>
  ),
};

export const Content: Story = {
  render: (args) => (
    <div style={row}>
      {contents.map((content) => (
        <Avatar {...args} key={content} size="xl" content={content} />
      ))}
    </div>
  ),
};

export const Presence: Story = {
  render: (args) => (
    <div style={row}>
      {statuses.map((status) => (
        <Avatar {...args} key={status} showStatus status={status} />
      ))}
    </div>
  ),
};

export const BrokenImage: Story = {
  args: { src: 'data:image/png;base64,AA==', content: 'image' },
};
