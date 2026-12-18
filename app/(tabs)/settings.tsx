import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { useAppStore } from '@/store/AppStore';
import { makeTheme, ThemeMode } from '@/theme/theme';

function SettingRow({ icon, title, subtitle, trailing }: { icon: string; title: string; subtitle?: string; trailing: React.ReactNode }) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return <View style={[styles.row, { borderBottomColor: theme.colors.border }]}>
    <View style={[styles.rowIcon, { backgroundColor: theme.colors.accentSoft }]}><MaterialCommunityIcons name={icon as never} size={19} color={theme.colors.accent} /></View>
    <View style={{ flex: 1 }}><Text style={[styles.rowTitle, { color: theme.colors.text }]}>{title}</Text>{subtitle ? <Text style={[styles.rowSubtitle, { color: theme.colors.muted }]}>{subtitle}</Text> : null}</View>
    {trailing}
  </View>;
}

export default function SettingsScreen() {
  const { settings, updateSettings } = useAppStore();
  const router = useRouter();
  const theme = makeTheme(settings.theme);
  const setTheme = (value: ThemeMode) => updateSettings({ theme: value });
  return (
    <Screen scroll>
      <PageHeader title="Settings" subtitle="Make Calyndo feel like yours" />
      <Text style={[styles.sectionLabel, { color: theme.colors.muted }]}>APPEARANCE</Text>
      <Panel style={styles.panel}>
        <SettingRow icon="theme-light-dark" title="Color theme" subtitle="Choose a comfortable look" trailing={
          <View style={[styles.segment, { backgroundColor: theme.colors.surfaceAlt }]}>
            {(['light', 'dark'] as const).map((mode) => <Pressable key={mode} onPress={() => setTheme(mode)} style={[styles.segmentItem, settings.theme === mode && { backgroundColor: theme.colors.surface }]}>
              <MaterialCommunityIcons name={mode === 'light' ? 'white-balance-sunny' : 'moon-waning-crescent'} size={16} color={settings.theme === mode ? theme.colors.accent : theme.colors.muted} />
            </Pressable>)}
          </View>
        } />
        <SettingRow icon="vibrate" title="Haptic feedback" subtitle="Gentle feedback on key presses" trailing={<Switch value={settings.haptics} onValueChange={(haptics) => updateSettings({ haptics })} trackColor={{ false: theme.colors.border, true: theme.colors.accent }} thumbColor="#FFFFFF" />} />
      </Panel>

      <Text style={[styles.sectionLabel, { color: theme.colors.muted }]}>CALCULATIONS</Text>
      <Panel style={styles.panel}>
        <View style={[styles.row, { borderBottomColor: theme.colors.border }]}>
          <View style={[styles.rowIcon, { backgroundColor: theme.colors.accentSoft }]}><MaterialCommunityIcons name="numeric" size={19} color={theme.colors.accent} /></View>
          <View style={{ flex: 1 }}><Text style={[styles.rowTitle, { color: theme.colors.text }]}>Result precision</Text><Text style={[styles.rowSubtitle, { color: theme.colors.muted }]}>Significant digits shown</Text></View>
        </View>
        <View style={styles.precisionChoices}>
          {[4, 6, 8, 10].map((precision) => {
            const active = settings.precision === precision;
            return <Pressable key={precision} onPress={() => updateSettings({ precision })} style={[styles.precisionChip, { backgroundColor: active ? theme.colors.accent : theme.colors.surfaceAlt }]}>
              <Text style={{ color: active ? '#FFFFFF' : theme.colors.muted, fontSize: 13, fontWeight: '700' }}>{precision}</Text>
            </Pressable>;
          })}
        </View>
      </Panel>

      <View style={styles.footer}>
        <View style={[styles.brandMark, { backgroundColor: theme.colors.accent }]}><MaterialCommunityIcons name="calculator-variant" size={17} color="#FFFFFF" /></View>
        <Text style={[styles.brand, { color: theme.colors.text }]}>Calyndo</Text>
        <Text style={[styles.version, { color: theme.colors.muted }]}>Version 1.0.0 · Made for the everyday</Text>
        <Pressable accessibilityRole="link" onPress={() => router.push('/privacy')} style={{ padding: 12 }}>
          <Text style={{ color: theme.colors.accent, fontWeight: '600', fontSize: 13 }}>Privacy policy</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1.3, marginBottom: 9, marginTop: 4 },
  panel: { paddingHorizontal: 14, paddingVertical: 2, marginBottom: 21 },
  row: { minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: StyleSheet.hairlineWidth },
  rowIcon: { width: 37, height: 37, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  rowTitle: { fontSize: 14, fontWeight: '600' },
  rowSubtitle: { fontSize: 11, marginTop: 4 },
  segment: { flexDirection: 'row', borderRadius: 13, padding: 3, gap: 2 },
  segmentItem: { width: 34, height: 31, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  precisionChoices: { flexDirection: 'row', gap: 9, paddingVertical: 13, paddingLeft: 48 },
  precisionChip: { width: 45, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  footer: { alignItems: 'center', paddingVertical: 17 },
  brandMark: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  brand: { fontSize: 15, fontWeight: '700' },
  version: { fontSize: 11, marginTop: 5 },
});
