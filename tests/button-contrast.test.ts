import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { expect, it } from 'vitest';

function readStyles(path: string) {
  return readFileSync(new URL(path, import.meta.url), 'utf8');
}

function declarations(css: string) {
  return new Map(
    [...css.matchAll(/(--benquerer-[\w-]+):\s*([^;]+);/g)].map(
      ([, name, value]) => [name, value.replace(/\s/g, '')],
    ),
  );
}

function luminance(name: string, tokens: ReadonlyMap<string, string>) {
  const visited = new Set<string>();
  let token = name;
  while (!visited.has(token)) {
    visited.add(token);
    const value = tokens.get(token);
    const alias = /^var\((--[\w-]+)\)$/.exec(value ?? '');
    if (alias) {
      token = alias[1];
      continue;
    }
    if (!value || !/^#[\da-f]{6}$/i.test(value)) {
      throw new Error(`Cor inválida para ${token}: ${value}`);
    }
    return [0.2126, 0.7152, 0.0722].reduce((total, coefficient, index) => {
      const channel =
        parseInt(value.slice(1 + 2 * index, 3 + 2 * index), 16) / 255;
      const linear =
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4;
      return total + coefficient * linear;
    }, 0);
  }
  throw new Error(`Alias circular para ${name}`);
}

it('mantém o contraste dos botões ativos em Claro e Escuro', () => {
  const primitives = declarations(
    readStyles('../src/tokens/primitives/colors.css'),
  );
  const component = declarations(
    readStyles('../src/components/Button/Button.tokens.css'),
  );
  const [light, dark] = readStyles('../src/tokens/semantic/colors.css').split(
    ":where([data-benquerer-theme='dark'])",
  );
  const failures: string[] = [];
  for (const [theme, css] of [
    ['Claro', light],
    ['Escuro', dark],
  ]) {
    const tokens = new Map([...primitives, ...declarations(css), ...component]);
    for (const tone of [
      'primary',
      'blue',
      'neutral',
      'purple',
      'teal',
      'green',
      'amber',
      'red',
    ]) {
      for (const surface of ['solid', 'plain', 'subtle']) {
        const prefix = `--benquerer-button-color-${tone}-${surface}`;
        const foreground = luminance(`${prefix}-foreground`, tokens);
        for (const state of ['default', 'hover', 'pressed']) {
          const background = luminance(`${prefix}-background-${state}`, tokens);
          const contrast =
            (Math.max(foreground, background) + 0.05) /
            (Math.min(foreground, background) + 0.05);
          if (contrast < 4.5) {
            failures.push(
              `${theme} / ${tone} / ${surface} / ${state} (${contrast.toFixed(2)}:1)`,
            );
          }
        }
      }
    }
  }
  expect(failures).toEqual([]);
});
