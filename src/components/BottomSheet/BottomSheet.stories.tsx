import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ban, Bookmark, Flag, Share2, VolumeX } from 'lucide-react';
import { Button } from '../Button/Button';
import { MenuItem } from '../MenuItem/MenuItem';
import { BottomSheet } from './BottomSheet';

const meta = {
  title: 'Components/Bottom Sheet',
  component: BottomSheet,
  args: {
    title: 'Opções do vídeo',
    context: 'video',
    trigger: <Button variant="surface">Abrir opções</Button>,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Folha modal para ações sobre vídeo, comentário ou perfil. Ao fechar com Escape ou pelo botão, o foco volta ao controle que a abriu.',
      },
    },
  },
} satisfies Meta<typeof BottomSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Video: Story = {
  args: {
    children: (
      <>
        <MenuItem icon={<Bookmark />}>Salvar</MenuItem>
        <MenuItem icon={<Share2 />}>Compartilhar</MenuItem>
        <MenuItem icon={<Flag />}>Denunciar vídeo</MenuItem>
      </>
    ),
  },
};
export const Comment: Story = {
  args: {
    context: 'comment',
    title: 'Opções do comentário',
    children: (
      <>
        <MenuItem icon={<Flag />}>Denunciar comentário</MenuItem>
        <MenuItem icon={<Ban />}>Bloquear conta</MenuItem>
      </>
    ),
  },
};
export const Profile: Story = {
  args: {
    context: 'profile',
    title: 'Opções do perfil',
    children: (
      <>
        <MenuItem icon={<VolumeX />}>Silenciar conta</MenuItem>
        <MenuItem icon={<Ban />}>Bloquear conta</MenuItem>
      </>
    ),
  },
};
