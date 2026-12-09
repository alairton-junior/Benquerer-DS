import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  AdLabel,
  Alert,
  BottomSheet,
  BreakReminder,
  Button,
  Card,
  Checkbox,
  Comment,
  Dialog,
  IconButton,
  MenuItem,
  PrePostWarning,
  ProtectionConfirmation,
  TabItem,
  TextArea,
  TextField,
  Toast,
  ToastProvider,
  WhyAmISeeingThis,
} from '../src/index.js';

describe('Componentes interativos', () => {
  it('aciona o botão por teclado e bloqueia a ativação durante o carregamento', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Salvar</Button>);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Salvar' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <Button onClick={onClick} loading>
        Salvar
      </Button>,
    );
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Carregando…' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('abre o Bottom Sheet por teclado e restaura o foco ao fechar com Escape', async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    render(
      <BottomSheet
        title="Opções do vídeo"
        trigger={<Button>Mais opções</Button>}
      >
        <MenuItem onClick={save}>Salvar</MenuItem>
      </BottomSheet>,
    );
    const trigger = screen.getByRole('button', { name: 'Mais opções' });
    await user.tab();
    await user.keyboard('{Enter}');
    const sheet = await screen.findByRole('dialog', {
      name: 'Opções do vídeo',
    });
    const saveAction = within(sheet).getByRole('button', { name: 'Salvar' });
    expect(saveAction).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(save).toHaveBeenCalledOnce();
    await user.keyboard('{Escape}');
    expect(sheet).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('anuncia a ação marcada sobre mídia e a página atual da navegação', () => {
    render(
      <>
        <IconButton
          emphasis="onMedia"
          aria-label="Curtir vídeo"
          toggled
          icon={<svg />}
        />
        <TabItem href="/perfil" icon={<svg />} selected>
          Perfil
        </TabItem>
        <AdLabel background="onMedia" />
      </>,
    );
    expect(
      screen.getByRole('button', { name: 'Curtir vídeo' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: 'Perfil' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByText('Publicidade')).toBeVisible();
  });

  it('nomeia e descreve os campos inválidos', () => {
    render(
      <>
        <TextField label="E-mail" errorMessage="Informe um e-mail válido." />
        <TextArea label="Relato" errorMessage="Descreva o que aconteceu." />
      </>,
    );
    const email = screen.getByRole('textbox', { name: 'E-mail' });
    const report = screen.getByRole('textbox', { name: 'Relato' });
    expect(email).toBeInvalid();
    expect(report).toBeInvalid();
    expect(email).toHaveAccessibleDescription('Informe um e-mail válido.');
    expect(report).toHaveAccessibleDescription('Descreva o que aconteceu.');
  });

  it('seleciona Checkbox por teclado, alterna pelo rótulo e participa do formulário', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Preferências">
        <Checkbox name="notifications" value="yes" label="Receber avisos" />
      </form>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Receber avisos' });
    expect(checkbox).not.toBeChecked();
    await user.tab();
    expect(checkbox).toHaveFocus();
    await user.keyboard(' ');
    expect(checkbox).toBeChecked();
    expect(
      new FormData(screen.getByRole<HTMLFormElement>('form')).get(
        'notifications',
      ),
    ).toBe('yes');
    await user.click(screen.getByText('Receber avisos'));
    expect(checkbox).not.toBeChecked();
  });

  it('anuncia seleção parcial e inclui descrição e erro no Checkbox', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox
        defaultChecked="indeterminate"
        label="Todas as opções"
        required
        description="Seleção do grupo."
        errorMessage="Selecione para continuar."
        onCheckedChange={onChange}
      />,
    );
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBePartiallyChecked();
    expect(checkbox).toBeInvalid();
    expect(checkbox).toHaveAccessibleDescription(
      'Seleção do grupo. Selecione para continuar.',
    );
    await userEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('expõe um único link no Card e omite a imagem de conteúdo sensível', () => {
    render(
      <Card
        href="/videos/1"
        title="Vídeo de teste"
        author="Ana"
        duration="0:45"
        thumbnail="/imagem-sensivel.jpg"
        sensitive
      />,
    );
    const card = screen.getByRole('link', { name: /Vídeo de teste/ });
    expect(card).toHaveAttribute('href', '/videos/1');
    expect(card).toHaveTextContent('Conteúdo sensível');
    expect(card.querySelector('img')).toBeNull();
  });

  it('anuncia um Alert urgente e mantém a ação fora da região de anúncio', async () => {
    const onAction = vi.fn();
    render(
      <Alert
        tone="error"
        announce="assertive"
        title="Falhou"
        message="Tente novamente."
        actionLabel="Tentar de novo"
        onAction={onAction}
      />,
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Tente novamente.');
    expect(within(alert).queryByRole('button')).not.toBeInTheDocument();
    await userEvent.click(
      screen.getByRole('button', { name: 'Tentar de novo' }),
    );
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('expõe a curtida pressionada e só mostra ações disponíveis no Comment', async () => {
    const onLike = vi.fn();
    render(
      <Comment
        author="Ana"
        timestamp="2 h"
        content="Gostei."
        liked
        onLike={onLike}
      />,
    );
    expect(
      screen.queryByRole('button', { name: 'Responder' }),
    ).not.toBeInTheDocument();
    await userEvent.click(
      screen.getByRole('button', { name: 'Curtir', pressed: true }),
    );
    expect(onLike).toHaveBeenCalledOnce();
  });

  it('preserva as propriedades anteriores de Dialog, Toast e Icon Button', () => {
    const dialog = render(
      <Dialog
        defaultOpen
        variant="destructive"
        eyebrow="Atenção"
        title="Excluir conta?"
        description="Você pode cancelar."
        primaryAction={{ children: 'Excluir' }}
      />,
    );
    expect(screen.getByRole('button', { name: 'Excluir' })).toHaveAttribute(
      'data-color',
      'danger',
    );
    dialog.unmount();

    const { container } = render(
      <ToastProvider>
        <Toast defaultOpen variant="protection" type="background">
          Ação protegida.
        </Toast>
      </ToastProvider>,
    );
    expect(
      container.querySelector('[data-variant="protection"]'),
    ).toBeInTheDocument();

    const icon = <svg aria-hidden="true" />;
    const { rerender } = render(
      <IconButton aria-label="Fechar" icon={icon} variant="tertiary" />,
    );
    const { className } = screen.getByRole('button', { name: 'Fechar' });
    rerender(
      <IconButton aria-label="Fechar" icon={icon} emphasis="tertiary" />,
    );
    expect(screen.getByRole('button', { name: 'Fechar' }).className).toBe(
      className,
    );
  });
});

describe('Segurança por design', () => {
  it('foca Cancelar ao abrir a confirmação e devolve o foco ao fechar com Escape', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <ProtectionConfirmation
        trigger={<Button>Proteger conta</Button>}
        action="block"
        target="@ana"
        consequences={['Essa pessoa não será avisada.']}
        onConfirm={onConfirm}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'Proteger conta' });
    await user.click(trigger);
    expect(
      screen.getByRole('dialog', { name: 'Bloquear @ana?' }),
    ).toHaveAccessibleDescription('Essa pessoa não será avisada.');
    expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onConfirm).not.toHaveBeenCalled();

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Bloquear' }));
    expect(onConfirm).toHaveBeenCalledWith('block');
  });

  it('mostra o progresso e aguarda a escolha no Break Reminder', async () => {
    const onLeave = vi.fn();
    const onContinue = vi.fn();
    render(
      <BreakReminder
        watched={12}
        total={12}
        onLeave={onLeave}
        onContinue={onContinue}
      />,
    );
    expect(
      screen.getByRole('heading', { name: 'Você viu 12 de 12' }),
    ).toHaveFocus();
    expect(onContinue).not.toHaveBeenCalled();
    await userEvent.click(
      screen.getByRole('button', { name: 'Sair por agora' }),
    );
    expect(onLeave).toHaveBeenCalledOnce();
  });

  it('abre o diálogo Você viu 1 de 1, restaura o foco e respeita a escolha', async () => {
    const user = userEvent.setup();
    const onLeave = vi.fn();
    const onContinue = vi.fn();
    render(
      <BreakReminder
        presentation="dialog"
        trigger={<Button>Ver resumo do bloco</Button>}
        watched={1}
        total={1}
        onLeave={onLeave}
        onContinue={onContinue}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'Ver resumo do bloco' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Você viu 1 de 1' });
    expect(within(dialog).getByRole('heading')).toHaveFocus();
    expect(dialog).toHaveAccessibleDescription(
      'Esses são os vídeos de hoje das contas que você segue.',
    );
    await user.keyboard('{Escape}');
    expect(dialog).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onLeave).not.toHaveBeenCalled();
    expect(onContinue).not.toHaveBeenCalled();

    await user.click(trigger);
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Ver mais vídeos',
      }),
    );
    expect(onContinue).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('foca Editar no aviso e só publica com uma escolha explícita', async () => {
    const onEdit = vi.fn();
    const onPublishAnyway = vi.fn();
    render(
      <PrePostWarning
        defaultOpen
        type="personalData"
        excerpt="Meu número de telefone"
        onEdit={onEdit}
        onPublishAnyway={onPublishAnyway}
      />,
    );
    const edit = screen.getByRole('button', { name: 'Editar' });
    expect(edit).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onEdit).toHaveBeenCalledOnce();
    expect(onPublishAnyway).not.toHaveBeenCalled();
  });

  it('explica o motivo e encaminha a escolha de um feed sem personalização', async () => {
    const onUseUnpersonalizedFeed = vi.fn();
    render(
      <WhyAmISeeingThis
        defaultOpen
        reasons={[{ kind: 'following', text: 'Você segue esta conta.' }]}
        onUseUnpersonalizedFeed={onUseUnpersonalizedFeed}
        onShowLess={vi.fn()}
        onViewData={vi.fn()}
      />,
    );
    const dialog = screen.getByRole('dialog', {
      name: 'Por que estou vendo isso?',
    });
    expect(within(dialog).getByRole('list')).toHaveTextContent(
      'Você segue esta conta.',
    );
    await userEvent.click(
      within(dialog).getByRole('button', {
        name: 'Usar feed não personalizado',
      }),
    );
    expect(onUseUnpersonalizedFeed).toHaveBeenCalledOnce();
  });
});
