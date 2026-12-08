import type { Preview } from '@storybook/react-vite';
import '../src/tokens/foundations.css';
import styles from './preview.module.css';

const preview = {
  initialGlobals: { benquererTheme: 'light' },
  globalTypes: {
    benquererTheme: {
      description: 'Tema de cor do Benquerer',
      toolbar: {
        title: 'Tema',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Claro' },
          { value: 'dark', title: 'Escuro' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, { globals, viewMode }) => (
      <div
        className={viewMode === 'story' ? styles.canvas : styles.example}
        data-benquerer-theme={
          globals.benquererTheme === 'dark' ? 'dark' : 'light'
        }
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    htmlLang: 'pt-BR',
    docs: {
      codePanel: true,
      source: { excludeDecorators: true },
    },
  },
} satisfies Preview;

export default preview;
