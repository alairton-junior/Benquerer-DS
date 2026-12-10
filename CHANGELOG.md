# Changelog

## Em desenvolvimento

### Adicionado

- Ad Label, Bottom Sheet, Menu Item e Tab Item, com exemplos no Storybook.
- Icon Button com `emphasis="onMedia"` e estado controlado por `toggled`.
- Bottom sheet opcional em Protection Confirmation e Pre-post Warning com `presentation="sheet"`.
- Break Reminder com `presentation="dialog"`, usado no fim do bloco dos feeds da demonstração.
- Aplicação de exemplo responsiva com os fluxos do protótipo navegável do Figma.
- Comment aceita `likeCount` para exibir um coração acompanhado da contagem de curtidas.
- Card oferece `type="thumbnail"` para grades de vídeo, com duração e status opcional.

### Corrigido

- Alinhamento lateral de títulos e controles em Dialog e Bottom Sheet.
- Contraste do Button sólido nos dois temas. Os tokens do componente são gerados a partir das variáveis do Figma.
- A preferência de som se mantém ao trocar de vídeo na aplicação e na prévia da landing page.
- Aliases de interação de Button Surface e Soft em ambos os temas. Os tokens de contraste acompanham o tema do contêiner.
- Adicionados cinco tokens semânticos de mídia e dois estados sutis neutros à fonte de Foundations.

## 0.2.0 — 2026-12-09

### Adicionado

- Card de vídeo, Checkbox, Alert e Comment.
- Protection Confirmation, Break Reminder, Pre-post Warning e Why Am I Seeing This.
- Entrada `benquerer-ds/tokens.json` com as variáveis do Figma e geração das folhas de fundações com aliases e modos.
- Painel de acessibilidade no Storybook, stories de foco e testes com Vitest, Testing Library e axe.
- Configuração de distribuição pública do pacote `benquerer-ds` no npm.

### Alterado

- Use `type` para a aparência de Chip, Dialog e Toast e `emphasis` no Icon Button. `variant` continua aceito. No Toast, use `announcementType` para definir a prioridade do anúncio.

## 0.1.0 — 2026-12-07

Primeira versão local do Benquerer para aplicações React.

### Adicionado

- Fundações de cor, tipografia, espaçamento, grid, forma, movimento e elevação, com tokens em CSS e temas Claro e Escuro.
- Button, Icon Button, Text, Logo, Avatar, Badge, Text Field, Text Area, Chip, Dialog e Toast.
- Documentação e exemplos interativos no Storybook, com seletor de tema.
- Distribuição em ESM com declarações TypeScript e entradas CSS para estilos, fundações e cores.

### Alterado

- O Button aceita `info`, `success`, `warning` e `danger`, nomes de tons usados no Figma. Os aliases `blue`, `green`, `amber` e `red` continuam disponíveis.
