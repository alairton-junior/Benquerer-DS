# Benquerer

Benquerer é um design system para aplicações web React, com foco em reutilização, personalização, acessibilidade e Safety by Design. O catálogo organiza as fundações em **Tokens**, os componentes de base em **Components** e os padrões de segurança em **Safety**.

[Entrega do desafio](https://benquerer-landing.vercel.app/entrega.html) · [Landing page](https://benquerer-landing.vercel.app) · [Storybook](https://benquerer-storybook.vercel.app) · [Figma](https://www.figma.com/design/07EwYKTYUIq3DxC51qn8kP/Zelo---DS) · [Correspondência de propriedades](docs/figma-parity.md)

## Desenvolvimento local

Use Node.js 24 ou superior e npm. Instale as versões registradas em `package-lock.json` com `npm ci`.

| Comando                   | Resultado                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run storybook`       | Inicia o catálogo em `http://localhost:6006`.                    |
| `npm run build-storybook` | Gera o catálogo estático em `storybook-static/`.                 |
| `npm test`                | Executa os testes de componente e de acessibilidade com axe.     |
| `npm run tokens:generate` | Gera o CSS de fundações a partir das variáveis do Figma.         |
| `npm run tokens:check`    | Verifica se as folhas de estilo geradas estão atualizadas.       |
| `npm run typecheck`       | Verifica o TypeScript em modo estrito.                           |
| `npm run lint`            | Executa o ESLint.                                                |
| `npm run format`          | Formata os arquivos com Prettier.                                |
| `npm run format:check`    | Verifica a formatação.                                           |
| `npm run build`           | Gera o módulo ESM e as declarações em `dist/`.                   |
| `npm pack --dry-run`      | Executa o build e lista os arquivos previstos para o pacote npm. |

## Estrutura

O Figma organiza o Benquerer em fundamentos, segurança por design, componentes de base e de segurança, padrões e governança. O CSS desta etapa vem das coleções de variáveis de fundações. Os padrões por faixa etária estão documentados como tokens, e as regras de produto ficam na camada da aplicação.

- `src/index.ts` define a entrada JavaScript da biblioteca.
- `src/components/` contém os componentes, seus estilos e suas stories.
- `src/tokens/` contém primitivos, aliases semânticos, fontes, modos e documentação das fundações.
- `.storybook/` configura o catálogo com React e Vite e inclui a página **Getting Started**. A documentação dos componentes e as stories são descobertas em `src/`.
- `vite.config.ts` configura o Vite em Library Mode. O Vite já processa arquivos `*.module.css`, e propriedades customizadas usam a sintaxe nativa de CSS.
- `tsconfig.json` checa a biblioteca e a configuração. `tsconfig.build.json` emite os tipos da biblioteca, excluindo as stories.
- `dist/` contém o JavaScript, as declarações e as folhas de estilo geradas.

## Landing page e aplicação de exemplo

O [app de exemplo](examples/landing-page/README.md) usa a versão local do Benquerer para implementar a landing page e o protótipo navegável do Figma. Use **Testar a aplicação** na landing page para abrir a demonstração responsiva.

## Componentes

| Área                     | Exports                                                                         |
| ------------------------ | ------------------------------------------------------------------------------- |
| Ações                    | `Button`, `IconButton`, `Chip`                                                  |
| Identidade e conteúdo    | `Text`, `Logo`, `Avatar`, `Badge`, `Card`, `Comment`                            |
| Formulários              | `TextField`, `TextArea`, `Checkbox`                                             |
| Feedback e sobreposições | `Alert`, `Dialog`, `Toast`, `ToastProvider`                                     |
| Segurança                | `ProtectionConfirmation`, `BreakReminder`, `PrePostWarning`, `WhyAmISeeingThis` |

Os componentes de segurança expõem callbacks para que a aplicação aplique as ações, acompanhe a reprodução e forneça os motivos reais das recomendações.

## Distribuição

Após a publicação da versão, instale a biblioteca com `npm install benquerer-ds`.

O pacote foi preparado para consumo via ESM em aplicações com React 19. React e React DOM são dependências de desenvolvimento e `peerDependencies`. O Vite os mantém externos, inclusive seus subcaminhos, para que a aplicação consumidora forneça uma única instalação.

O npm instala Radix UI, Class Variance Authority e Lucide React como dependências de execução da biblioteca.

Importe `benquerer-ds/styles.css` para carregar os estilos dos componentes, as fontes e todos os tokens. Use `benquerer-ds/foundations.css` para carregar apenas as fundações, ou `benquerer-ds/colors.css` para carregar as cores. As fontes são distribuídas no subconjunto latino.

Use `benquerer-ds/tokens.json` para consumir a exportação das variáveis do Figma em ferramentas. O JSON preserva os modos e aliases. O build gera as folhas de fundações com os nomes CSS do Benquerer. Consulte **Tokens / Source** no Storybook para ver as coleções.

Use `data-benquerer-theme="dark"` no contêiner para aplicar o tema Escuro. A classe `.benquerer-grid` aplica o grid responsivo do Figma.

```tsx
import { Button } from 'benquerer-ds';
import 'benquerer-ds/styles.css';

export function SaveButton() {
  return <Button type="submit">Salvar preferência</Button>;
}
```

O Button usa Class Variance Authority e o catálogo de ícones usa Lucide React.

## Contribuição

Consulte o [guia de contribuição](CONTRIBUTING.md) para executar o catálogo, atualizar tokens e verificar mudanças.

## Versionamento

O Benquerer usa versionamento semântico (`MAJOR.MINOR.PATCH`). A série `0.x` é de desenvolvimento inicial. A API pública inclui os exports de JavaScript e TypeScript, as entradas CSS, `benquerer-ds/tokens.json` e os tokens semânticos documentados.

| Mudança                                                                  | Incremento                                    |
| ------------------------------------------------------------------------ | --------------------------------------------- |
| Correção compatível, como corrigir o foco de um componente               | `PATCH`                                       |
| Adição compatível, como um componente, variante ou token semântico       | `MINOR`                                       |
| Mudança incompatível, como remover uma prop ou renomear um token público | `MINOR` em `0.x`, `MAJOR` a partir de `1.0.0` |

Registre mudanças no [changelog](CHANGELOG.md) em linguagem voltada a quem usa a biblioteca. Use a seção **Em desenvolvimento** até a próxima versão. Para alterações incompatíveis, marque o impacto e dê um exemplo de migração.

Use commits no formato `tipo(escopo): descrição`, com escopo opcional. Exemplos: `feat(chip): adiciona variante removível` e `fix(dialog): restaura foco ao fechar`. Marque mudanças incompatíveis com `!` e um rodapé `BREAKING CHANGE`.

Para preparar uma versão:

1. Revise o changelog e mova as notas para uma seção com a versão e a data.
2. Atualize `package.json` e `package-lock.json` juntos com `npm version <versão> --no-git-tag-version`.
3. Execute `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run tokens:check`, `npm run build`, `npm run build-storybook` e `npm pack --dry-run`.
4. Faça o commit `chore(release): v<versão>` e crie uma tag anotada `v<versão>` no commit validado.

## Publicação no npm

1. No commit da versão, confirme que `package.json`, `package-lock.json`, o changelog e a tag apontam para a mesma versão.
2. Execute `npm publish --dry-run` para conferir o conteúdo e o destino antes de publicar.
3. Autentique-se com `npm login` e execute `npm publish`. O manifesto configura o pacote `benquerer-ds` como público em `registry.npmjs.org`. O npm executa o build por meio de `prepack`.
4. Confirme a publicação com `npm view benquerer-ds@<versão> version --registry=https://registry.npmjs.org/`.
