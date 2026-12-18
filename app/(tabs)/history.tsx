import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

export default function HistoryScreen() {
  const { settings, history, clearHistory } = useAppStore();
  const theme = makeTheme(settings.theme);
  const confirmClear = () => Alert.alert('Clear history?', 'This removes all saved calculations from this device.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Clear', style: 'destructive', onPress: clearHistory },
  ]);

  return (
    <Screen scroll>
      <PageHeader title="History" subtitle={`${history.length} saved calculation${history.length === 1 ? '' : 's'}`}
        action={history.length > 0 ? <Pressable onPress={confirmClear} accessibilityRole="button" accessibilityLabel="Clear history" style={[styles.clearButton, { backgroundColor: theme.colors.surfaceAlt }]}><MaterialCommunityIcons name="delete-outline" size={19} color={theme.colors.danger} /></Pressable> : undefined} />
      {history.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.colors.accentSoft }]}><MaterialCommunityIcons name="history" size={30} color={theme.colors.accent} /></View>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Nothing here yet</Text>
          <Text style={[styles.emptyBody, { color: theme.colors.muted }]}>Your completed calculations will show up here for quick reference.</Text>
        </View>
      ) : history.map((entry) => (
        <Panel key={entry.id} style={styles.entry}>
          <View style={styles.entryTop}>
            <Text style={[styles.expression, { color: theme.colors.muted }]} numberOfLines={1}>{entry.expression}</Text>
            <Text style={[styles.date, { color: theme.colors.muted }]}>{new Date(entry.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</Text>
          </View>
          <Text style={[styles.result, { color: theme.colors.text }]} numberOfLines={1} adjustsFontSizeToFit>= {entry.result}</Text>
        </Panel>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  clearButton: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  emptyWrap: { flex: 1, minHeight: 390, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  emptyIcon: { width: 66, height: 66, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  emptyTitle: { fontSize: 19, fontWeight: '700', textAlign: 'center' },
  emptyBody: { fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8, maxWidth: 270 },
  entry: { paddingHorizontal: 16, paddingVertical: 15, marginBottom: 10, borderRadius: 18 },
  entryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  expression: { fontSize: 14, flex: 1 },
  date: { fontSize: 11 },
  result: { fontSize: 23, fontWeight: '700', textAlign: 'right', marginTop: 8 },
});
