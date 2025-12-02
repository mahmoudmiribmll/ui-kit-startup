import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const theme = create({
  base: 'dark',
  brandTitle: 'UI Kit',
  brandUrl: '/',

  // UI
  appBg: '#09090B',
  appContentBg: '#0F0F12',
  appBorderColor: '#27272D',
  appBorderRadius: 6,

  // Text colors
  textColor: '#FAFAFA',
  textMutedColor: '#A1A1AA',

  // Toolbar
  barTextColor: '#A1A1AA',
  barSelectedColor: '#6366F1',
  barBg: '#0F0F12',

  // Form colors
  inputBg: '#17171B',
  inputBorder: '#27272D',
  inputTextColor: '#FAFAFA',
  inputBorderRadius: 6,
});

addons.setConfig({
  theme,
});
