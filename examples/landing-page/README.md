# Landing page e aplicação do Benquerer

[Entrega do desafio](https://benquerer-landing.vercel.app/entrega.html) · [Landing page](https://benquerer-landing.vercel.app) · [Testar a aplicação](https://benquerer-landing.vercel.app/aplicacao.html) · [Storybook](https://benquerer-storybook.vercel.app)

O exemplo em React e TypeScript usa a versão local do design system. Na prévia do feed da landing page, role os vídeos no desktop ou use as setas no celular. O botão **Testar a aplicação** abre a demonstração interativa em `aplicacao.html`. [Landing page no Figma](https://www.figma.com/design/07EwYKTYUIq3DxC51qn8kP/Benquerer-DS?node-id=648-2) · [Protótipo navegável no Figma](https://www.figma.com/design/07EwYKTYUIq3DxC51qn8kP/Benquerer-DS?node-id=645-2)

## Rodar localmente

Com Node.js 24 ou superior, execute os comandos na raiz do repositório.

```bash
npm ci
npm --prefix examples/landing-page ci
npm --prefix examples/landing-page run dev
```

Para gerar as páginas em `examples/landing-page/dist/`, execute `npm --prefix examples/landing-page run build`.

O tema padrão é claro, inclusive quando o sistema usa o modo escuro. A escolha feita no botão do cabeçalho fica salva no navegador. Use `?theme=light` ou `?theme=dark` para abrir uma página em um tema específico.

## Ambientes

- `develop` recebe as alterações em validação e usa implantações de **Preview** no Vercel.
- `main` recebe as alterações aprovadas e é a referência para os domínios de **Production**.

Os dois projetos no Vercel recebem os builds da aplicação e do Storybook separadamente.

## Estrutura do código

```text
src/
├── templates/
│   ├── landing-page/
│   │   ├── components/
│   │   └── sections/
│   └── application/
│       ├── components/
│       └── screens/
├── components/
├── assets/
│   ├── landing-page/
│   ├── application/
│   └── feed/
├── data/
├── config/
└── hooks/
```

Cada template compõe a página. Seções e telas concentram sua interface, estilos locais e conteúdo específico. Os componentes e dados usados pelas duas páginas ficam em `components/` e `data/`.

## Mídia e estado da demonstração

As publicações do feed são de Isabelle Reinbold. O avatar usa o retrato da landing page do Figma. Os vídeos ficam em [src/assets/feed/videos](src/assets/feed/videos).

Na aplicação e na prévia da landing page, o feed começa sem som. Quando a pessoa ativa o som, a escolha vale para os outros vídeos do feed até que ela silencie ou recarregue a página. Na aplicação, o vídeo continua tocando no topo enquanto a lista de comentários rola. Ao pausar pelo vídeo, a ação de reproduzir aparece no centro. As amostras de componentes da seção **Veja na prática** são ilustrativas. Os perfis usam contagens de exemplo. Comentários, curtidas, salvamentos, denúncias, rascunhos e controles de privacidade ficam na sessão local.

## Destinos dos links

Configure os links oficiais em `examples/landing-page/.env.local`.

```dotenv
VITE_DOWNLOAD_URL=
VITE_FAMILY_GUIDE_URL=
VITE_PRIVACY_URL=
VITE_HELP_URL=
VITE_ACCESSIBILITY_URL=
```

Reinicie o Vite após alterar as variáveis. Quando o link de download ou do guia estiver vazio, o botão informa que o destino está indisponível.
