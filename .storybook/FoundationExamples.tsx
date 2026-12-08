import type { CSSProperties } from 'react';
import '../src/tokens/foundations.css';
import styles from './foundation-examples.module.css';

interface TokenBlock {
  selector: string;
  tokens: [string, string][];
}

function readBlocks(source: string): TokenBlock[] {
  return Array.from(
    source.matchAll(/([^{}]+)\{([^{}]*)\}/g),
    ([, selector, body]) => ({
      selector: selector.trim().replaceAll(/['"]/g, ''),
      tokens: Array.from(
        body.matchAll(/(--benquerer-[\w-]+)\s*:\s*([^;]+);/g),
        ([, name, value]) => [name, value.trim().replace(/\s+/g, ' ')],
      ),
    }),
  );
}

export function TokenTable({
  source,
  label,
  scope = ':root',
}: {
  source: string;
  label: string;
  scope?: string;
}) {
  const block = readBlocks(source).find(({ selector }) =>
    selector.includes(scope),
  );
  if (!block) return null;

  return (
    <table className={styles.tokens} aria-label={label}>
      <thead>
        <tr>
          <th scope="col">Token CSS</th>
          <th scope="col">Valor ou referência</th>
        </tr>
      </thead>
      <tbody>
        {block.tokens.map(([name, value]) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>
              <code>{value}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SpaceScale({ source }: { source: string }) {
  const tokens =
    readBlocks(source)[0]?.tokens.filter(([name]) =>
      name.startsWith('--benquerer-space-'),
    ) ?? [];
  return (
    <ul className={styles.spaces}>
      {tokens.map(([name]) => (
        <li key={name}>
          <code>{name}</code>
          <span
            className={styles.spaceBar}
            style={{ width: `var(${name})` }}
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );
}

export function GridExample({
  mode,
  columns,
}: {
  mode: string;
  columns: number;
}) {
  return (
    <div className={styles.gridFrame} data-benquerer-grid={mode}>
      <div className="benquerer-grid">
        {Array.from({ length: columns }, (_, i) => (
          <span className={styles.gridColumn} key={i}>
            {i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TypographyExamples({ source }: { source: string }) {
  const prefixes =
    readBlocks(source)[0]
      ?.tokens.map(([name]) => name)
      .filter((name) => name.endsWith('-font-family'))
      .map((name) => name.replace('-font-family', '')) ?? [];

  function textStyle(prefix: string): CSSProperties {
    return {
      fontFamily: `var(${prefix}-font-family)`,
      fontSize: `var(${prefix}-font-size)`,
      fontWeight: `var(${prefix}-font-weight)`,
      lineHeight: `var(${prefix}-line-height)`,
      letterSpacing: `var(${prefix}-letter-spacing)`,
    };
  }

  return (
    <div className={styles.typeSamples}>
      {prefixes.map((prefix) => (
        <section className={styles.typeSample} key={prefix}>
          <code>{prefix.replace('--benquerer-type-', '')}</code>
          <div className={styles.typeModes}>
            <div data-benquerer-type="wide" style={textStyle(prefix)}>
              Ações com clareza
            </div>
            <div data-benquerer-type="narrow" style={textStyle(prefix)}>
              Ações com clareza
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function ElevationExamples() {
  return (
    <div className={styles.elevation}>
      {['sm', 'md', 'lg'].map((size) => (
        <div
          className={styles.shadow}
          key={size}
          style={{ boxShadow: `var(--benquerer-shadow-${size})` }}
        >
          <code>--benquerer-shadow-{size}</code>
        </div>
      ))}
    </div>
  );
}
