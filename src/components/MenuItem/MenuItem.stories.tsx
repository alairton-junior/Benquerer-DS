import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bookmark } from 'lucide-react';
import { MenuItem } from './MenuItem';

const meta = {
  title: 'Components/Menu Item',
  component: MenuItem,
  args: { children: 'Salvar', icon: <Bookmark /> },
  parameters: {
    docs: {
      description: {
        component:
          'Linha de ação para Bottom Sheet e outros painéis. Tem estados de hover, pressionado e foco por teclado.',
      },
    },
  },
} satisfies Meta<typeof MenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithChevron: Story = { args: { hasChevron: true } };
export const Disabled: Story = { args: { disabled: true } };
