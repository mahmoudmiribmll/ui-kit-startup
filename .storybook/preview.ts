import type { Preview } from '@storybook/react';
import { withThemeByClassName } from '@storybook/addon-themes';
import '../src/styles/globals.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      disable: true, // We use CSS variables for theming
    },
    layout: 'centered',
  },
  decorators: [
    withThemeByClassName({
      themes: {
        dark: 'dark',
        light: 'light',
      },
      defaultTheme: 'dark',
    }),
  ],
};

export default preview;
