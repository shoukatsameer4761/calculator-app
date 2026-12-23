import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { SpringPressable } from '@/components/SpringPressable';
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
      <PageHeader title="History" subtitle={history.length > 0 ? `${history.length} saved math adventure${history.length === 1 ? '' : 's'}` : 'Your saved number adventures'}
        action={history.length > 0 ? <SpringPressable onPress={confirmClear} accessibilityRole="button" accessibilityLabel="Clear history" style={[styles.clearButton, { backgroundColor: theme.colors.surfaceAlt }]}><MaterialCommunityIcons name="delete-outline" size={19} color={theme.colors.danger} /></SpringPressable> : undefined} />
      {history.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Animated.View entering={FadeInDown.duration(350)} style={[styles.emptyIcon, { backgroundColor: theme.colors.sky }]}><Text style={styles.emptyBird}>🐣</Text></Animated.View>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Your nest is empty</Text>
          <Text style={[styles.emptyBody, { color: theme.colors.muted }]}>Tap = after a calculation and Pip will keep it here for you.</Text>
        </View>
      ) : history.map((entry, index) => (
        <Animated.View key={entry.id} entering={FadeInDown.delay(Math.min(index * 55, 440)).duration(300)}>
          <Panel style={styles.entry}>
            <View style={styles.entryTop}>
              <Text style={[styles.expression, { color: theme.colors.muted }]} numberOfLines={1}>{entry.expression}</Text>
              <Text style={[styles.date, { color: theme.colors.muted }]}>{new Date(entry.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</Text>
            </View>
            <Text style={[styles.result, { color: theme.colors.text }]} numberOfLines={1} adjustsFontSizeToFit>= {entry.result}</Text>
          </Panel>
        </Animated.View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  clearButton: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  emptyWrap: { flex: 1, minHeight: 390, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  emptyIcon: { width: 76, height: 76, borderRadius: 27, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  emptyBird: { fontSize: 40 },
  emptyTitle: { fontSize: 19, fontWeight: '700', textAlign: 'center' },
  emptyBody: { fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8, maxWidth: 270 },
  entry: { paddingHorizontal: 16, paddingVertical: 15, marginBottom: 10, borderRadius: 18 },
  entryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  expression: { fontSize: 14, flex: 1 },
  date: { fontSize: 11 },
  result: { fontSize: 23, fontWeight: '700', textAlign: 'right', marginTop: 8 },
});
