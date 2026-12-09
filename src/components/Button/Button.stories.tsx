import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent } from 'storybook/test';
import { ArrowLeft, ArrowRight, Check, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from './Button';

const variants = ['solid', 'soft', 'surface', 'outline', 'ghost'] as const;
const colors = [
  'primary',
  'info',
  'neutral',
  'purple',
  'teal',
  'success',
  'warning',
  'danger',
] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const iconOptions = {
  None: null,
  Plus: <Plus />,
  ArrowLeft: <ArrowLeft />,
  ArrowRight: <ArrowRight />,
  Check: <Check />,
  Search: <Search />,
};
const iconControl = {
  control: { type: 'select', labels: { None: 'Sem ícone' } },
  options: Object.keys(iconOptions),
  mapping: iconOptions,
} as const;

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.5rem',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

async function formatSource(source: string) {
  const [{ format }, { default: babel }, { default: estree }] =
    await Promise.all([
      import('prettier/standalone'),
      import('prettier/plugins/babel'),
      import('prettier/plugins/estree'),
    ]);

  try {
    const jsxSource = source.replace(
      /\b(leftIcon|rightIcon)=(["'])(\w+)\2/g,
      (attribute, prop: string, _, icon: string) => {
        if (!Object.hasOwn(iconOptions, icon)) return attribute;
        return icon === 'None' ? '' : `${prop}={<${icon} />}`;
      },
    );
    const formatted = await format(jsxSource, {
      parser: 'babel-ts',
      plugins: [babel, estree],
      printWidth: 60,
      singleQuote: true,
      singleAttributePerLine: true,
    });
    return formatted.replace(
      /^([ \t]*)(<Button)( [^<>\n]+)?>([^<>\n]+)(<\/Button>;?)$/gm,
      (
        _,
        indent: string,
        tag: string,
        props: string | undefined,
        label: string,
        close: string,
      ) => {
        const opening = props
          ? `${tag}\n${indent}  ${props.trim()}\n${indent}>`
          : `${tag}>`;
        return `${indent}${opening}\n${indent}  ${label}\n${indent}${close}`;
      },
    );
  } catch {
    return source;
  }
}

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Continuar',
    disabled: false,
    leftIcon: 'None',
    rightIcon: 'None',
  },
  parameters: { docs: { source: { transform: formatSource } } },
  argTypes: {
    children: { control: 'text', description: 'Rótulo da ação.' },
    variant: {
      control: 'select',
      options: variants,
      description: 'Estilo visual.',
    },
    color: {
      control: 'select',
      options: colors,
      description: 'Família de cor.',
    },
    size: {
      control: 'radio',
      options: sizes,
      description: 'Tamanho do botão.',
    },
    disabled: {
      control: 'boolean',
      description: 'Desativa o botão e aplica o estado visual indisponível.',
    },
    loading: {
      control: 'boolean',
      description: 'Mantém o foco e bloqueia novos acionamentos.',
    },
    loadingLabel: { control: 'text', description: 'Rótulo durante a espera.' },
    leftIcon: {
      ...iconControl,
      description: 'Ícone decorativo antes do texto.',
    },
    rightIcon: {
      ...iconControl,
      description: 'Ícone decorativo depois do texto.',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Focus: Story = {
  play: async () => {
    await userEvent.tab();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: (args) => (
    <div style={row}>
      {colors.map((color) => (
        <Button key={color} {...args} color={color}>
          {color}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {args.children}
        </Button>
      ))}
    </div>
  ),
};

export const Icons: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} leftIcon={<Plus />}>
        Adicionar
      </Button>
      <Button {...args} rightIcon={<ArrowRight />}>
        Avançar
      </Button>
      <Button {...args} leftIcon={<Plus />} rightIcon={<ArrowRight />}>
        Criar e avançar
      </Button>
      <Button {...args} rightIcon={<ArrowRight />} disabled>
        Avançar indisponível
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args}>Salvar preferência</Button>
      <Button {...args} disabled>
        Indisponível
      </Button>
      <Button {...args} loading loadingLabel="Salvando…">
        Salvar preferência
      </Button>
    </div>
  ),
};

function SubmissionExample() {
  const [pending, setPending] = useState(false);

  return (
    <form
      style={row}
      onSubmit={(event) => {
        event.preventDefault();
        setPending(true);
      }}
    >
      <Button type="submit" loading={pending} loadingLabel="Salvando…">
        Salvar
      </Button>
      <Button variant="ghost" onClick={() => setPending(false)}>
        Reiniciar exemplo
      </Button>
    </form>
  );
}

export const Submission: Story = {
  render: () => <SubmissionExample />,
};

export const NeutralSurface: Story = {
  args: { variant: 'surface', color: 'neutral', children: 'Baixar o app' },
  parameters: {
    docs: {
      description: {
        story:
          'Variante usada na landing page nos temas claro e escuro. A borda identifica Surface e o fundo reage a hover e pressionamento.',
      },
    },
  },
};
