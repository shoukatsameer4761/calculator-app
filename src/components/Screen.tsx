import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

export function Screen({ children, scroll = false, contentStyle }: React.PropsWithChildren<{ scroll?: boolean; contentStyle?: ViewStyle }>) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      {scroll ? <ScrollView contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>{children}</ScrollView>
        : <View style={[styles.content, contentStyle]}>{children}</View>}
    </SafeAreaView>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, { color: theme.colors.muted }]}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

export function Panel({ children, style }: React.PropsWithChildren<{ style?: ViewStyle }>) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return <View style={[styles.panel, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, style]}>{children}</View>;
}

export const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 18 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 22, minHeight: 54 },
  title: { fontSize: 29, lineHeight: 34, fontWeight: '700', letterSpacing: -0.7 },
  subtitle: { fontSize: 14, marginTop: 5 },
  panel: { borderWidth: 1, borderRadius: 24, padding: 18 },
});
