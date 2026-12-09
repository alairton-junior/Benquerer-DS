# Contribuição

Use Node.js 24 ou superior e execute `npm ci`. Rode `npm run storybook` para trabalhar nos componentes e nas fundações localmente.

- Mantenha o TypeScript estrito, os estilos em CSS Modules e os valores de tema nas propriedades customizadas do Benquerer.
- Coloque as stories ao lado dos componentes. Use títulos em inglês e explicações em português. Mostre estados acionáveis de foco, erro e desabilitado quando o componente os tiver.
- Antes de ampliar a API, confira os exports em `src/index.ts` e a [correspondência com o Figma](docs/figma-parity.md).
- Ao atualizar variáveis do Figma, mantenha os nomes e aliases no JSON, rode `npm run tokens:generate` e revise a diferença nas folhas geradas.
- Use `npm run test` para cobrir comportamento de teclado, nomes e descrições acessíveis e fluxos interativos. Use o painel **Accessibility** no Storybook para inspecionar regras dependentes de renderização, como contraste.
- Antes de entregar, execute `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run tokens:check` e `npm run build`. Execute `npm run build-storybook` se alterar o catálogo e `npm pack --dry-run` se alterar a distribuição.

Registre mudanças públicas em **Em desenvolvimento** no [CHANGELOG](CHANGELOG.md) e siga a convenção de commits do [README](README.md#versionamento).
