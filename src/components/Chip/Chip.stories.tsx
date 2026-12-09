import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { useState } from 'react';
import { Chip } from './Chip';

const meta = {
  title: 'Components/Chip',
  component: Chip,
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Category: Story = {
  args: { children: 'Acessibilidade', type: 'category' },
};

export const Filter: Story = {
  args: { children: 'Acessibilidade', type: 'filter' },
};

export const Selected: Story = {
  args: { children: 'Acessibilidade', type: 'filter', defaultPressed: true },
};

export const Disabled: Story = {
  args: { children: 'Acessibilidade', type: 'filter', disabled: true },
};

function RemovableExample() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <Chip
      type="removable"
      removeLabel="Remover Acessibilidade"
      onRemove={() => setVisible(false)}
    >
      Acessibilidade
    </Chip>
  ) : (
    <span role="status">Filtro removido.</span>
  );
}

export const Removable: Story = {
  args: { children: 'Acessibilidade' },
  render: () => <RemovableExample />,
};

export const Focus: Story = {
  args: { children: 'Acessibilidade', type: 'filter' },
  play: async () => {
    await userEvent.tab();
  },
};
