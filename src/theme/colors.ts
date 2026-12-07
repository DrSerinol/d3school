export interface D3Palette {
  isDark: boolean;
  green: string;
  greenDark: string;
  darkNavy: string;
  mint: string;
  cream: string;
  pink: string;
  sky: string;
  softGray: string;
  errorRed: string;
  errorBg: string;
  blueBadge: string;
  purpleBadge: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  codeFrame: string;
  codeBg: string;
  text: string;
  textMuted: string;
  outline: string;
}

export const LIGHT_PALETTE: D3Palette = {
  isDark: false,
  green: '#04AA6D',
  greenDark: '#059862',
  darkNavy: '#282A35',
  mint: '#D9EEE1',
  cream: '#FFF4A3',
  pink: '#FFC0C7',
  sky: '#96D4D4',
  softGray: '#F3ECEA',
  errorRed: '#D93025',
  errorBg: '#FDE8E8',
  blueBadge: '#1A73E8',
  purpleBadge: '#7C3AED',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceVariant: '#E7E9EB',
  codeFrame: '#E7E9EB',
  codeBg: '#FFFFFF',
  text: '#282A35',
  textMuted: '#4A505E',
  outline: '#D0D5DD',
};

export const DARK_PALETTE: D3Palette = {
  isDark: true,
  green: '#04AA6D',
  greenDark: '#059862',
  darkNavy: '#282A35',
  mint: '#D9EEE1',
  cream: '#FFF4A3',
  pink: '#FFC0C7',
  sky: '#96D4D4',
  softGray: '#F3ECEA',
  errorRed: '#FF6B6B',
  errorBg: '#3B1D22',
  blueBadge: '#60A5FA',
  purpleBadge: '#A78BFA',
  background: '#15202B',
  surface: '#1D2A35',
  surfaceVariant: '#2C3440',
  codeFrame: '#2C3440',
  codeBg: '#15202B',
  text: '#F1F5F9',
  textMuted: '#CBD5E1',
  outline: '#3B4758',
};
