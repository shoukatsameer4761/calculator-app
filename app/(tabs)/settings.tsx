import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { SpringPressable } from '@/components/SpringPressable';
import { useAppStore } from '@/store/AppStore';
import { companions, getCompanion } from '@/theme/companions';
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
  const companion = getCompanion(settings.companion);
  const setTheme = (value: ThemeMode) => updateSettings({ theme: value });
  return (
    <Screen scroll>
      <PageHeader title="Settings" subtitle="Make your little nest feel like yours" />
      <Text style={[styles.sectionLabel, { color: theme.colors.muted }]}>PICK A BIRD BUDDY</Text>
      <View style={styles.companionChoices}>
        {companions.map((item) => {
          const active = settings.companion === item.id;
          return <SpringPressable key={item.id} onPress={() => updateSettings({ companion: item.id })}
            accessibilityLabel={`${item.name} bird buddy${active ? ', selected' : ''}`}
            style={[styles.companionCard, { backgroundColor: active ? theme.colors.accentSoft : theme.colors.surface, borderColor: active ? theme.colors.accent : theme.colors.border }]}>
            <Text style={styles.companionBird}>{item.bird}</Text>
            <Text style={[styles.companionName, { color: theme.colors.text }]}>{item.name}</Text>
          </SpringPressable>;
        })}
      </View>
      <View style={[styles.buddyMessage, { backgroundColor: theme.colors.sky }]}>
        <Text style={styles.buddyMessageBird}>{companion.bird}</Text>
        <Text style={[styles.buddyMessageText, { color: theme.colors.text }]}>{companion.hello}</Text>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.colors.muted }]}>YOUR NEST</Text>
      <Panel style={styles.panel}>
        <SettingRow icon="theme-light-dark" title="Color theme" subtitle="Choose a comfortable look" trailing={
          <View style={[styles.segment, { backgroundColor: theme.colors.surfaceAlt }]}>
            {(['light', 'dark'] as const).map((mode) => <SpringPressable key={mode} onPress={() => setTheme(mode)} style={[styles.segmentItem, settings.theme === mode && { backgroundColor: theme.colors.surface }]}>
              <MaterialCommunityIcons name={mode === 'light' ? 'white-balance-sunny' : 'moon-waning-crescent'} size={16} color={settings.theme === mode ? theme.colors.accent : theme.colors.muted} />
            </SpringPressable>)}
          </View>
        } />
        <SettingRow icon="vibrate" title="Haptic feedback" subtitle="Gentle feedback on key presses" trailing={<Switch value={settings.haptics} onValueChange={(haptics) => updateSettings({ haptics })} trackColor={{ false: theme.colors.border, true: theme.colors.accent }} thumbColor="#FFFFFF" />} />
      </Panel>

      <Text style={[styles.sectionLabel, { color: theme.colors.muted }]}>MATH DISPLAY</Text>
      <Panel style={styles.panel}>
        <View style={[styles.row, { borderBottomColor: theme.colors.border }]}>
          <View style={[styles.rowIcon, { backgroundColor: theme.colors.accentSoft }]}><MaterialCommunityIcons name="numeric" size={19} color={theme.colors.accent} /></View>
          <View style={{ flex: 1 }}><Text style={[styles.rowTitle, { color: theme.colors.text }]}>Result precision</Text><Text style={[styles.rowSubtitle, { color: theme.colors.muted }]}>Significant digits shown</Text></View>
        </View>
        <View style={styles.precisionChoices}>
          {[4, 6, 8, 10].map((precision) => {
            const active = settings.precision === precision;
            return <SpringPressable key={precision} onPress={() => updateSettings({ precision })} style={[styles.precisionChip, { backgroundColor: active ? theme.colors.accent : theme.colors.surfaceAlt }]}>
              <Text style={{ color: active ? theme.colors.onAccent : theme.colors.muted, fontSize: 13, fontWeight: '700' }}>{precision}</Text>
            </SpringPressable>;
          })}
        </View>
      </Panel>

      <View style={styles.footer}>
        <View style={[styles.brandMark, { backgroundColor: theme.colors.sunshine }]}><Text style={styles.footerBird}>{companion.bird}</Text></View>
        <Text style={[styles.brand, { color: theme.colors.text }]}>Calyndo</Text>
        <Text style={[styles.version, { color: theme.colors.muted }]}>Version 1.0.0 · Made for the everyday</Text>
        <SpringPressable accessibilityRole="link" onPress={() => router.push('/privacy')} style={{ padding: 12 }}>
          <Text style={{ color: theme.colors.accent, fontWeight: '600', fontSize: 13 }}>Privacy policy</Text>
        </SpringPressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1.3, marginBottom: 9, marginTop: 4 },
  panel: { paddingHorizontal: 14, paddingVertical: 2, marginBottom: 21 },
  companionChoices: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  companionCard: { flex: 1, minHeight: 88, borderWidth: 1.5, borderRadius: 20, alignItems: 'center', justifyContent: 'center', gap: 3 },
  companionBird: { fontSize: 30 },
  companionName: { fontSize: 12, fontWeight: '700' },
  buddyMessage: { minHeight: 47, borderRadius: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 21 },
  buddyMessageBird: { fontSize: 20 },
  buddyMessageText: { fontSize: 13, fontWeight: '600' },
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
  footerBird: { fontSize: 18 },
  brand: { fontSize: 15, fontWeight: '700' },
  version: { fontSize: 11, marginTop: 5 },
});
