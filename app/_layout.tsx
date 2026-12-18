import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { AppStoreProvider, useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

function RootNavigator() {
  const { settings, ready } = useAppStore();
  const theme = makeTheme(settings.theme);
  return (
    <>
      <StatusBar style={settings.theme === 'dark' ? 'light' : 'dark'} backgroundColor={theme.colors.background} />
      {ready ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }} /> :
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background }}><ActivityIndicator color={theme.colors.accent} /></View>}
    </>
  );
}

export default function RootLayout() {
  return <AppStoreProvider><RootNavigator /></AppStoreProvider>;
}
