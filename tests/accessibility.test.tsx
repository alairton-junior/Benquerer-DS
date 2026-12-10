import { render } from '@testing-library/react';
import axe from 'axe-core';
import type { ReactElement } from 'react';
import { expect, it } from 'vitest';
import {
  AdLabel,
  Alert,
  Avatar,
  Badge,
  BottomSheet,
  BreakReminder,
  Button,
  Card,
  Checkbox,
  Chip,
  Comment,
  Dialog,
  IconButton,
  Logo,
  MenuItem,
  PrePostWarning,
  ProtectionConfirmation,
  TabItem,
  Text,
  TextArea,
  TextField,
  Toast,
  ToastProvider,
  WhyAmISeeingThis,
} from '../src/index.js';

const noop = () => {};
const cases: [string, ReactElement][] = [
  [
    'Alert',
    <Alert
      tone="warning"
      title="Confira a configuração"
      message="Apenas seguidores aprovados podem ver."
    />,
  ],
  ['Avatar', <Avatar name="Ana" />],
  ['Badge', <Badge>Privado</Badge>],
  ['Ad Label', <AdLabel />],
  [
    'Bottom Sheet',
    <BottomSheet defaultOpen context="video" title="Opções do vídeo">
      <MenuItem>Salvar</MenuItem>
    </BottomSheet>,
  ],
  [
    'Break Reminder',
    <BreakReminder watched={8} total={8} onLeave={noop} onContinue={noop} />,
  ],
  ['Button', <Button>Salvar</Button>],
  ['Card', <Card href="/video" title="Vídeo" author="Ana" duration="0:20" />],
  [
    'Card Thumbnail',
    <Card type="thumbnail" href="/video" title="Vídeo" duration="0:20" />,
  ],
  [
    'Checkbox',
    <Checkbox label="Li os termos" errorMessage="Confirme para continuar." />,
  ],
  ['Chip', <Chip variant="filter">Receitas</Chip>],
  [
    'Comment',
    <Comment author="Ana" timestamp="2 h" content="Gostei." onReply={noop} />,
  ],
  [
    'Dialog',
    <Dialog
      defaultOpen
      type="consent"
      eyebrow="Privacidade"
      title="Compartilhar?"
      description="Você pode alterar esta escolha."
      primaryAction={{ children: 'Sim' }}
      secondaryAction={{ children: 'Agora não' }}
    />,
  ],
  [
    'Icon Button',
    <IconButton aria-label="Fechar" icon={<svg aria-hidden="true" />} />,
  ],
  ['Logo', <Logo />],
  ['Menu Item', <MenuItem>Salvar</MenuItem>],
  [
    'Pre-post Warning',
    <PrePostWarning
      defaultOpen
      type="offensiveLanguage"
      excerpt="Trecho do texto"
      onEdit={noop}
      onPublishAnyway={noop}
    />,
  ],
  [
    'Protection Confirmation',
    <ProtectionConfirmation
      defaultOpen
      action="mute"
      target="@ana"
      consequences={['Ela não será avisada.']}
      onConfirm={noop}
    />,
  ],
  ['Text', <Text>Uma descrição</Text>],
  [
    'Tab Item',
    <TabItem href="/feed" icon={<svg aria-hidden="true" />}>
      Início
    </TabItem>,
  ],
  ['Text Area', <TextArea label="Relato" errorMessage="Informe o relato." />],
  ['Text Field', <TextField label="Nome" />],
  [
    'Toast',
    <ToastProvider>
      <Toast defaultOpen type="success">
        Alterações salvas.
      </Toast>
    </ToastProvider>,
  ],
  [
    'Why Am I Seeing This',
    <WhyAmISeeingThis
      defaultOpen
      reasons={[{ kind: 'following', text: 'Você segue esta conta.' }]}
      onShowLess={noop}
      onUseUnpersonalizedFeed={noop}
      onViewData={noop}
    />,
  ],
];

it.each(cases)('%s passa nas regras axe no DOM', async (_name, component) => {
  const { container } = render(component);
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(
    results.violations.map(({ id, nodes }) => ({
      rule: id,
      targets: nodes.map(({ target, failureSummary }) => ({
        target,
        failureSummary,
      })),
    })),
  ).toEqual([]);
});
