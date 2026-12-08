import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import type { BadgeColor } from './Badge';

const labels = {
  neutral: 'Pendente',
  info: 'Em análise',
  success: 'Aprovado',
  warning: 'Atenção',
  danger: 'Recusado',
} satisfies Record<BadgeColor, string>;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Em análise', color: 'info' },
  argTypes: { color: { control: 'select', options: Object.keys(labels) } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--benquerer-gap-tight)',
      }}
    >
      {(Object.entries(labels) as [BadgeColor, string][]).map(
        ([color, label]) => (
          <Badge key={color} color={color}>
            {label}
          </Badge>
        ),
      )}
    </div>
  ),
};
