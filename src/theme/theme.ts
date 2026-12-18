export type ThemeMode = 'light' | 'dark';

export type AppTheme = {
  mode: ThemeMode;
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    border: string;
    accent: string;
    accentSoft: string;
    onAccent: string;
    danger: string;
    tab: string;
  };
};

export function makeTheme(mode: ThemeMode): AppTheme {
  const dark = mode === 'dark';
  return {
    mode,
    colors: {
      background: dark ? '#101817' : '#F6F8F5',
      surface: dark ? '#192321' : '#FFFFFF',
      surfaceAlt: dark ? '#202D2A' : '#EAF3F0',
      text: dark ? '#F2F7F4' : '#172C29',
      muted: dark ? '#9AACA6' : '#71827C',
      border: dark ? '#2C3B37' : '#E3EAE5',
      accent: '#167C68',
      accentSoft: dark ? '#1D4239' : '#D9EEE7',
      onAccent: '#FFFFFF',
      danger: '#C85D56',
      tab: dark ? '#192321' : '#FFFFFF',
    },
  };
}
