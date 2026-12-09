import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Comment } from './Comment';
import type { CommentProps } from './Comment';

function InteractiveComment(args: CommentProps) {
  const [liked, setLiked] = useState(false);
  return (
    <Comment
      {...args}
      liked={liked}
      likeCount={liked ? 13 : 12}
      onLike={() => setLiked((value) => !value)}
    />
  );
}

const meta = {
  title: 'Components/Comment',
  tags: ['autodocs'],
  component: Comment,
  args: {
    author: 'Bia Martins',
    timestamp: '2 h',
    content: 'Fiz aqui e deu certo! Obrigada por compartilhar.',
    onReply: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Exibe autor, data e conteúdo. Renderize as ações disponíveis passando os callbacks de resposta ou curtida. Use likeCount para mostrar um coração com a contagem atual.',
      },
    },
  },
} satisfies Meta<typeof Comment>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Root: Story = {
  render: (args) => <InteractiveComment {...args} />,
};
export const Reply: Story = { args: { level: 'reply', onReply: undefined } };
