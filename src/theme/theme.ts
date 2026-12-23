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
    sunshine: string;
    onSunshine: string;
    sky: string;
    danger: string;
    tab: string;
  };
};

export function makeTheme(mode: ThemeMode): AppTheme {
  const dark = mode === 'dark';
  return {
    mode,
    colors: {
      background: dark ? '#14231C' : '#F5F8EE',
      surface: dark ? '#1D3026' : '#FFFEF9',
      surfaceAlt: dark ? '#263C2D' : '#EAF4E3',
      text: dark ? '#F5F7E9' : '#20372B',
      muted: dark ? '#A5B89F' : '#718475',
      border: dark ? '#30483A' : '#DAE7D3',
      accent: dark ? '#81D194' : '#2C8A62',
      accentSoft: dark ? '#25412D' : '#DDEFD8',
      onAccent: dark ? '#14251A' : '#FFFFFF',
      sunshine: '#F3C75B',
      onSunshine: '#21382B',
      sky: dark ? '#294247' : '#DDEFF0',
      danger: '#C85D56',
      tab: dark ? '#1D3026' : '#FFFEF9',
    },
  };
}
