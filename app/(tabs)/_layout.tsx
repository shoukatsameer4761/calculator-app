import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const icons = {
  index: 'calculator-variant',
  converter: 'swap-horizontal',
  history: 'history',
  settings: 'tune-variant',
} as const;

export default function TabLayout() {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: theme.colors.accent,
      tabBarInactiveTintColor: theme.colors.muted,
      tabBarStyle: {
        height: 74,
        paddingTop: 8,
        paddingBottom: 10,
        backgroundColor: theme.colors.tab,
        borderTopColor: theme.colors.border,
      },
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      tabBarIcon: ({ color, size }) => {
        const name = icons[route.name as keyof typeof icons] ?? 'circle-outline';
        return <MaterialCommunityIcons name={name} color={color as string} size={size} />;
      },
    })}>
      <Tabs.Screen name="index" options={{ title: 'Calculator' }} />
      <Tabs.Screen name="converter" options={{ title: 'Convert' }} />
      <Tabs.Screen name="history" options={{ title: 'History' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
