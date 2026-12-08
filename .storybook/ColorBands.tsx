import primitiveSource from '../src/tokens/primitives/colors.css?raw';
import semanticSource from '../src/tokens/semantic/colors.css?raw';
import styles from './color-bands.module.css';

const primitives = new Map(
  Array.from(
    primitiveSource.matchAll(/(--benquerer-[\w-]+):\s*([^;]+);/g),
    ([, token, value]) => [token, value.trim()],
  ),
);

function readAliases(scope: string) {
  return new Map(
    Array.from(
      scope.matchAll(
        /(--benquerer-color-[\w-]+):\s*var\(\s*(--benquerer-[\w-]+)\s*\)/g,
      ),
      ([, token, target]) => [token, target],
    ),
  );
}

const [light, dark] = semanticSource.split('}').map(readAliases);

function resolveColor(
  token: string,
  theme: Map<string, string>,
): string | undefined {
  const visited = new Set<string>();
  while (!visited.has(token)) {
    visited.add(token);
    const value = primitives.get(token);
    if (value?.startsWith('#')) return value.toUpperCase();
    const target =
      value?.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1] ?? theme.get(token);
    if (!target) return;
    token = target;
  }
}

const families = new Map<string, string[]>();
for (const token of primitives.keys()) {
  const name = token.slice('--benquerer-'.length);
  const family = name.startsWith('neutral-action-')
    ? 'neutral actions'
    : name.split('-')[0];
  const title = family[0].toUpperCase() + family.slice(1);
  const tokens = families.get(title) ?? [];
  tokens.push(token);
  families.set(title, tokens);
}

export function PrimitiveColors() {
  return Array.from(families, ([title, tokens]) => {
    const showWeights = tokens.every((token) =>
      /^--benquerer-[a-z]+-\d{1,4}$/.test(token),
    );

    return (
      <section key={title} className={styles.family}>
        <h2>{title}</h2>
        <div className={styles.rampScroll} aria-hidden="true">
          <div className={styles.ramp}>
            {tokens.map((token) => (
              <div className={styles.stop} key={token}>
                <div
                  className={styles.swatch}
                  style={{ backgroundColor: `var(${token})` }}
                />
                {showWeights && (
                  <span className={styles.weight}>
                    {token.split('-').at(-1)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        <table className={styles.values} aria-label={title}>
          <thead>
            <tr>
              <th scope="col">Token CSS</th>
              <th scope="col">Hexadecimal</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token) => (
              <tr key={token}>
                <th scope="row">
                  <code>{token}</code>
                </th>
                <td>
                  <code>{resolveColor(token, light)}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  });
}

export function SemanticColors({
  descriptions,
}: {
  descriptions: Record<string, string>;
}) {
  return (
    <table className={styles.values} aria-label="Tokens semânticos">
      <thead>
        <tr>
          <th scope="col">Token CSS</th>
          <th scope="col">Claro</th>
          <th scope="col">Escuro</th>
        </tr>
      </thead>
      <tbody>
        {Array.from(light, ([token, target]) => (
          <tr key={token}>
            <th scope="row">
              <code>{token}</code>
              {descriptions[token] && (
                <span className={styles.primitive}>{descriptions[token]}</span>
              )}
            </th>
            {[
              { name: 'light', reference: target, theme: light },
              {
                name: 'dark',
                reference: dark.get(token) ?? target,
                theme: dark,
              },
            ].map(({ name, reference, theme }) => {
              const hex = resolveColor(reference, theme);
              return (
                <td key={name}>
                  <span className={styles.sample}>
                    <span
                      className={styles.chip}
                      style={{ backgroundColor: hex }}
                      aria-hidden="true"
                    />
                    <code>{hex}</code>
                  </span>
                  <code className={styles.primitive}>{reference}</code>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
