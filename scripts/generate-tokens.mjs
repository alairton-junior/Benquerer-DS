import console from 'node:console';
import { readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import { format, resolveConfig } from 'prettier';

const tokenRoot = new URL('../src/tokens/', import.meta.url);
const input = JSON.parse(
  await readFile(new URL('figma-variables.json', tokenRoot), 'utf8'),
);
const collections = new Map(
  input.collections.map((collection) => [collection.name, collection]),
);
const check = process.argv.includes('--check');

const colorPrimitives = 'Cor / Primitivos';
const colorSemantics = 'Cor / Semânticos';
const dimensionPrimitives = 'Dimensão / Primitivos';
const motion = 'Movimento / Base';
const primaryNames = {
  'color-action-primary-default': 'color-background-action-primary',
  'color-action-primary-hover': 'color-background-action-primary-hover',
  'color-action-primary-label': 'color-content-on-action-primary',
};

function cssName(collection, { name, codeSyntax }) {
  const syntax = /^var\(--([\w-]+)\)$/.exec(codeSyntax)?.[1];
  if (!syntax) throw new Error(`Nome CSS inválido para ${name}: ${codeSyntax}`);
  if (collection === colorPrimitives)
    return '--benquerer-' + name.replaceAll('/', '-');
  if (collection !== colorSemantics) return '--benquerer-' + syntax;
  return (
    '--benquerer-' +
    (primaryNames[syntax] ??
      (syntax.startsWith('color-') ? syntax : 'color-' + syntax))
  );
}

const references = new Map(
  input.collections.flatMap(({ name, variables }) =>
    variables.map((variable) => [variable.codeSyntax, cssName(name, variable)]),
  ),
);

const round = (value) => Number(value.toFixed(4));
const byte = (value) => Math.round(value * 255);

function cssValue(variable, mode) {
  const value = variable.values[mode];
  const syntax = variable.codeSyntax;
  if (value == null)
    throw new Error(`Valor ausente para ${variable.name} no modo ${mode}.`);
  if (typeof value === 'object' && 'alias' in value) {
    const reference = references.get(value.alias);
    if (!reference) throw new Error(`Alias desconhecido: ${value.alias}`);
    return `var(${reference})`;
  }
  if (variable.type === 'COLOR') {
    const channels = [value.r, value.g, value.b].map(byte);
    return round(value.a) === 1
      ? '#' +
          channels
            .map((channel) => channel.toString(16).padStart(2, '0'))
            .join('')
      : `rgb(${channels.join(' ')} / ${round(value.a * 100)}%)`;
  }
  if (variable.type === 'STRING' && syntax.startsWith('var(--type-family-')) {
    const fallback =
      syntax === 'var(--type-family-mono)'
        ? 'ui-monospace, monospace'
        : 'system-ui, sans-serif';
    return `${JSON.stringify(value)}, ${fallback}`;
  }
  if (variable.type !== 'FLOAT') return String(value);
  const number = round(value);
  if (/^var\(--type-(font-size|line-height|tracking)-/.test(syntax))
    return number / 16 + 'rem';
  if (syntax.startsWith('var(--motion-duration-')) return number + 'ms';
  if (/^var\(--(dimension-|shadow-length-|radius-value-)/.test(syntax))
    return number + 'px';
  return String(number);
}

const shadow = (size, layer) =>
  ['offset-x', 'offset-y', 'blur', 'spread', 'color']
    .map((part) => `var(--benquerer-shadow-${size}-layer-${layer}-${part})`)
    .join(' ');

// Compatibilidade CSS e comportamentos específicos da web.
const elevationExtras = [
  `--benquerer-shadow-sm: ${shadow('sm', 1)};`,
  `--benquerer-shadow-md: ${shadow('md', 1)}, ${shadow('md', 2)};`,
  `--benquerer-shadow-lg: ${shadow('lg', 1)};`,
  '--benquerer-border-width-default: var(--benquerer-dimension-1);',
];
const reducedMotion = `@media (prefers-reduced-motion: reduce) {
  :root {
    --benquerer-motion-duration-fast: 0ms;
    --benquerer-motion-duration-base: 100ms;
    --benquerer-motion-duration-slow: 150ms;
    --benquerer-motion-easing-standard: linear;
    --benquerer-motion-easing-enter: linear;
    --benquerer-motion-easing-exit: linear;
    --benquerer-motion-distance-sm: var(--benquerer-dimension-0);
    --benquerer-motion-distance-md: var(--benquerer-dimension-0);
    --benquerer-motion-distance-lg: var(--benquerer-dimension-0);
    --benquerer-motion-scale-press: 1;
    --benquerer-motion-scale-enter: 1;
    --benquerer-motion-loop: 0;
  }
}`;

const recipes = [
  { path: 'primitives/colors.css', groups: [colorPrimitives] },
  {
    path: 'semantic/colors.css',
    groups: [colorSemantics],
    selectors: {
      Claro: ":where(:root, [data-benquerer-theme='light'])",
      Escuro: ":where([data-benquerer-theme='dark'])",
    },
    extras: [
      '--benquerer-color-experience-explore-background: var(--benquerer-color-experience-participate-background);',
      '--benquerer-color-experience-explore-foreground: var(--benquerer-color-experience-participate-foreground);',
    ],
  },
  {
    path: 'primitives/dimensions.css',
    groups: [dimensionPrimitives],
    extras: ['--benquerer-dimension-1: 1px;'],
  },
  { path: 'primitives/typography.css', groups: ['Tipografia / Primitivos'] },
  {
    path: 'primitives/elevation.css',
    groups: ['Forma e elevação / Primitivos'],
  },
  { path: 'semantic/spacing.css', groups: ['Dimensão / Espaçamentos'] },
  { path: 'semantic/sizes.css', groups: ['Dimensão / Tamanhos'] },
  {
    path: 'semantic/typography.css',
    groups: ['Tipografia / Semânticos'],
    append: await readFile(
      new URL('web/typography-narrow.css', tokenRoot),
      'utf8',
    ),
  },
  {
    path: 'semantic/elevation.css',
    groups: ['Forma e elevação / Raios', 'Forma e elevação / Sombras'],
    extras: elevationExtras,
  },
  {
    path: 'semantic/contrast.css',
    groups: ['Componente / Contraste'],
    selectors: { Base: ':where(:root, [data-benquerer-theme])' },
  },
  { path: 'semantic/density.css', groups: ['Componente / Dimensão'] },
  { path: 'semantic/shape.css', groups: ['Componente / Raios'] },
  {
    path: '../components/Button/Button.tokens.css',
    groups: ['Componentes / Tokens'],
    selectors: { Base: ":where([data-benquerer-component='button'])" },
    extras: [
      '--benquerer-button-hit-inset: var(--benquerer-space-1);',
      '--benquerer-button-target-min: var(--benquerer-size-target-min);',
      '--benquerer-button-radius: var(--benquerer-shape-control);',
      '--benquerer-button-icon-size: var(--benquerer-size-icon-lg);',
      '--benquerer-button-focus-width: var(--benquerer-space-half);',
      '--benquerer-button-disabled-opacity: 0.58;',
      '--benquerer-button-spinner-duration: 800ms;',
    ],
  },
  {
    path: 'semantic/motion.css',
    groups: [motion],
    extras: ['--benquerer-motion-loop: 1;'],
    append: reducedMotion,
  },
  {
    path: 'semantic/safety.css',
    groups: ['Segurança / Padrões por faixa'],
    selectors: {
      '12 a 15': ":where([data-benquerer-age-group='12-15'])",
      '16 e 17': ":where([data-benquerer-age-group='16-17'])",
      '18 ou mais': ":where([data-benquerer-age-group='18-plus'])",
    },
  },
];

for (const {
  path,
  groups,
  selectors = { Base: ':root' },
  extras = [],
  append = '',
} of recipes) {
  const blocks = Object.entries(selectors).map(([mode, selector]) => {
    const declarations = groups.flatMap((group) => {
      const collection = collections.get(group);
      if (!collection?.modes.includes(mode))
        throw new Error(`Modo ${mode} ausente em ${group}.`);
      return collection.variables.map((variable) => {
        const name = cssName(group, variable);
        return `${name}: ${cssValue(variable, mode)};`;
      });
    });
    return `${selector} {\n${[...declarations, ...extras].join('\n')}\n}`;
  });
  const destination = new URL(path, tokenRoot);
  const output = await format(
    [
      '/* Gerado por npm run tokens:generate a partir de figma-variables.json. */',
      ...blocks,
      append,
    ].join('\n\n'),
    { ...(await resolveConfig(fileURLToPath(destination))), parser: 'css' },
  );
  if (check) {
    const current = await readFile(destination, 'utf8');
    if (current !== output) {
      console.error(`CSS desatualizado: ${path}`);
      process.exitCode = 1;
    }
  } else {
    await writeFile(destination, output);
  }
}
