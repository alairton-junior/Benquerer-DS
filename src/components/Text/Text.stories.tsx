import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';
import { textVariants } from './text-variants';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: {
    children: 'Design para interações mais cuidadosas.',
    variant: 'body-md',
    tone: 'primary',
  },
  argTypes: {
    children: { control: 'text', description: 'Conteúdo do texto.' },
    variant: {
      control: 'select',
      options: [...textVariants],
      description: 'Papel tipográfico dos foundations.',
    },
    tone: {
      control: 'select',
      options: ['primary', 'secondary', 'muted', 'inherit'],
      description: 'Papel semântico da cor.',
    },
    as: {
      control: 'select',
      options: ['p', 'span', 'h1', 'h2', 'h3', 'label', 'code'],
      description: 'Tag HTML escolhida para o contexto.',
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Typography: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--benquerer-space-4)' }}>
      {textVariants.map((variant) => (
        <div key={variant}>
          <Text as="code" variant="code-sm" tone="secondary">
            {variant}
          </Text>
          <Text variant={variant}>Design com cuidado</Text>
        </div>
      ))}
    </div>
  ),
};

export const Semantics: Story = {
  render: () => (
    <section>
      <Text as="h2" variant="title-md">
        Preferências de privacidade
      </Text>
      <Text tone="secondary">Escolha quem pode ver seu perfil.</Text>
      <Text as="label" htmlFor="text-profile" variant="label-md">
        Nome do perfil
      </Text>
      <input id="text-profile" />
    </section>
  ),
};
