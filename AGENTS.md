# Convenções do Benquerer

## Código e API pública

- Escreva o código da biblioteca em TypeScript estrito. Use `import type` para importações que só representem tipos.
- Mantenha `src/index.ts` como entrada pública. Exponha apenas APIs que façam parte da etapa em desenvolvimento.
- Preserve React e React DOM como `peerDependencies` e externos ao bundle, incluindo seus subcaminhos.
- Ao adicionar estilos, use `*.module.css` para escopo local e propriedades customizadas de CSS para os valores que precisarem ser configuráveis.
- Ao implementar componentes, prefira HTML semântico. Use Radix UI Primitives para padrões de interação apropriados e CVA para variantes de estilo. Verifique navegação por teclado, foco e nomes acessíveis nos controles interativos.
- Coloque stories `*.stories.ts` ou `*.stories.tsx` ao lado do código correspondente. Documente nelas os estados que já existem.
- Escreva os títulos da documentação do Storybook em inglês e o texto explicativo em português.
- Nomeie escalas primitivas de cor como `--benquerer-<família>-<peso>`. Preserve os identificadores das cores nomeadas e use `--benquerer-color-` para os tokens semânticos.

## Trabalho assistido por IA

- Antes de propor uma API, consulte `src/index.ts`, o código em `src/` e as stories existentes. Reutilize o que já atende ao pedido. Quando faltar uma peça, descreva a necessidade e mantenha a proposta de expansão dentro do escopo da etapa.
- Consulte [`ds-ai-rails`](.agents/skills/ds-ai-rails/SKILL.md) ao orientar o uso do Benquerer por agentes. Ao relatar uma alteração, indique os arquivos que sustentam a proposta e as verificações executadas.
- Na etapa de tokens, consulte [`ds-token-architecture`](.agents/skills/ds-token-architecture/SKILL.md). Use definições para valores primitivos e aliases semânticos para representar seu uso. Reserve tokens de componente para necessidades específicas demonstradas.

## Verificação

- Use npm e mantenha `package-lock.json` junto com alterações nas dependências.
- Execute `npm run format:check`, `npm run lint`, `npm run typecheck` e `npm run build` antes de concluir uma alteração.
- Execute `npm run build-storybook` ao alterar stories ou a configuração do catálogo. Use `npm pack --dry-run` ao alterar o build ou os metadados de distribuição.
- Mantenha `dist/` e `storybook-static/` como saídas geradas localmente. Atualize o README quando os comandos, os requisitos ou as entradas públicas mudarem.

## Versionamento

- Siga a política de versão e de commits no README. Mantenha alterações públicas na seção **Em desenvolvimento** de `CHANGELOG.md`.
- Trate os exports, as entradas CSS e os tokens semânticos documentados como contratos públicos. Descreva a migração quando houver quebra de compatibilidade.
- Em uma release, mantenha as versões do manifesto, do lockfile, do changelog e da tag alinhadas.
