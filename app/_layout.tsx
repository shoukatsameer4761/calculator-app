import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AppStoreProvider, useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const MIN_SPLASH_VISIBLE_MS = 700;
const splashStartedAt = Date.now();

// Keep the native brand screen visible until local preferences and the first app view are ready.
void SplashScreen.preventAutoHideAsync().catch(() => undefined);

function RootNavigator() {
  const { settings, ready } = useAppStore();
  const theme = makeTheme(settings.theme);
  const [rootLaidOut, setRootLaidOut] = useState(false);

  useEffect(() => {
    if (!ready || !rootLaidOut) return;

    const remainingSplashTime = Math.max(0, MIN_SPLASH_VISIBLE_MS - (Date.now() - splashStartedAt));
    const timeout = setTimeout(() => {
      void SplashScreen.hideAsync().catch(() => undefined);
    }, remainingSplashTime);

    return () => clearTimeout(timeout);
  }, [ready, rootLaidOut]);

  return (
    <View style={{ flex: 1 }} onLayout={() => setRootLaidOut(true)}>
      <StatusBar style={settings.theme === 'dark' ? 'light' : 'dark'} />
      {ready ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }} /> :
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background }}><ActivityIndicator color={theme.colors.accent} /></View>}
    </View>
  );
}

export default function RootLayout() {
  return <AppStoreProvider><RootNavigator /></AppStoreProvider>;
}
