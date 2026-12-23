import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const icons = {
  index: 'calculator-variant',
  converter: 'swap-horizontal',
  history: 'history',
  settings: 'tune-variant',
} as const;

function AnimatedTabIcon({ name, color, size, focused }: { name: string; color: string; size: number; focused: boolean }) {
  const scale = useSharedValue(focused ? 1.12 : 1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  useEffect(() => {
    scale.value = withSpring(focused ? 1.12 : 1, { damping: 13, stiffness: 220 });
  }, [focused, scale]);

  return <Animated.View style={animatedStyle}><MaterialCommunityIcons name={name as never} color={color} size={size} /></Animated.View>;
}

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
      tabBarIcon: ({ color, size, focused }) => {
        const name = icons[route.name as keyof typeof icons] ?? 'circle-outline';
        return <AnimatedTabIcon name={name} color={color as string} size={size} focused={focused} />;
      },
    })}>
      <Tabs.Screen name="index" options={{ title: 'Calculator' }} />
      <Tabs.Screen name="converter" options={{ title: 'Convert' }} />
      <Tabs.Screen name="history" options={{ title: 'History' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
