import type { Meta, StoryObj } from '@storybook/react-vite';
import { AdLabel } from './AdLabel';

const meta = {
  title: 'Components/Ad Label',
  component: AdLabel,
  parameters: {
    docs: {
      description: {
        component:
          'Identifica conteúdo pago antes do conteúdo e sem exigir interação. Use onMedia sobre vídeo ou imagem.',
      },
    },
  },
} satisfies Meta<typeof AdLabel>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = {};
export const OnMedia: Story = {
  args: { background: 'onMedia' },
  decorators: [
    (Story) => (
      <div
        style={{
          background: 'var(--benquerer-color-media-background)',
          padding: 'var(--benquerer-space-4)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
