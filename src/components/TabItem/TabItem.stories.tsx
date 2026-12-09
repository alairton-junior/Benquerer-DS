import type { Meta, StoryObj } from '@storybook/react-vite';
import { CirclePlay, Search } from 'lucide-react';
import { useState } from 'react';
import { TabItem } from './TabItem';

const meta = {
  title: 'Components/Tab Item',
  component: TabItem,
  args: { children: 'Início', icon: <CirclePlay /> },
  parameters: {
    docs: {
      description: {
        component:
          'Item da navegação inferior. A aba atual recebe indicador visual e aria-current. Use href quando houver um destino navegável.',
      },
    },
  },
} satisfies Meta<typeof TabItem>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Navigation: Story = {
  render: function NavigationExample() {
    const [home, setHome] = useState(true);
    return (
      <nav aria-label="Navegação do exemplo">
        <TabItem
          icon={<CirclePlay />}
          selected={home}
          onClick={() => setHome(true)}
        >
          Início
        </TabItem>
        <TabItem
          icon={<Search />}
          selected={!home}
          onClick={() => setHome(false)}
        >
          Explorar
        </TabItem>
      </nav>
    );
  },
};
