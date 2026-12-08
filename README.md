# Benquerer

Benquerer é um design system para aplicações web React, com foco em reutilização, personalização, acessibilidade e Safety by Design. As fundações do Figma estão documentadas em **Tokens** no Storybook, e o Button está em **Components**.

## Desenvolvimento local

Use Node.js 24 ou superior e npm. Instale as versões registradas em `package-lock.json` com `npm ci`.

| Comando                   | Resultado                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run storybook`       | Inicia o catálogo em `http://localhost:6006`.                    |
| `npm run build-storybook` | Gera o catálogo estático em `storybook-static/`.                 |
| `npm run typecheck`       | Verifica o TypeScript em modo estrito.                           |
| `npm run lint`            | Executa o ESLint.                                                |
| `npm run format`          | Formata os arquivos com Prettier.                                |
| `npm run format:check`    | Verifica a formatação.                                           |
| `npm run build`           | Gera o módulo ESM e as declarações em `dist/`.                   |
| `npm pack --dry-run`      | Executa o build e lista os arquivos previstos para o pacote npm. |

## Estrutura

O Figma organiza o Benquerer em fundamentos, segurança por design, componentes de base e de segurança, padrões e governança. O CSS desta etapa vem das coleções de variáveis de fundações. Os padrões por faixa etária estão documentados como tokens, e as regras de produto ficam na camada da aplicação.

- `src/index.ts` define a entrada JavaScript da biblioteca.
- `src/components/Button/` contém o Button e sua documentação no Storybook.
- `src/components/Text/` contém o Text e as amostras dos papéis tipográficos.
- `src/tokens/` contém primitivos, aliases semânticos, fontes, modos e documentação das fundações.
- `.storybook/` configura o catálogo com React e Vite. A documentação MDX e as stories TypeScript são descobertas em `src/`.
- `vite.config.ts` configura o Vite em Library Mode. O Vite já processa arquivos `*.module.css`, e propriedades customizadas usam a sintaxe nativa de CSS.
- `tsconfig.json` checa a biblioteca e a configuração. `tsconfig.build.json` emite os tipos da biblioteca, excluindo as stories.
- `dist/` contém o JavaScript, as declarações e as folhas de estilo geradas.

## Distribuição

O pacote foi preparado para consumo via ESM em aplicações com React 19. React e React DOM são dependências de desenvolvimento e `peerDependencies`. O Vite os mantém externos, inclusive seus subcaminhos, para que a aplicação consumidora forneça uma única instalação.

Importe `benquerer/styles.css` para carregar os estilos dos componentes, as fontes e todos os tokens. Use `benquerer/foundations.css` para carregar apenas as fundações, ou `benquerer/colors.css` para carregar as cores. As fontes são distribuídas no subconjunto latino.

Use `data-benquerer-theme="dark"` no contêiner para aplicar o tema Escuro. A classe `.benquerer-grid` aplica o grid responsivo do Figma.

```tsx
import { Button } from 'benquerer';
import 'benquerer/styles.css';

export function SaveButton() {
  return <Button type="submit">Salvar preferência</Button>;
}
```

O Button usa Class Variance Authority e o catálogo de ícones usa Lucide React. O campo `private` bloqueia a publicação enquanto o projeto está em fase inicial. A publicação futura exige definir o nome definitivo no npm e remover esse bloqueio.
