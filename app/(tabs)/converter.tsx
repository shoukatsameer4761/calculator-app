import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { categories, CategoryKey, convert } from '@/lib/conversions';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const categoryNames = Object.keys(categories) as CategoryKey[];

export default function ConverterScreen() {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  const [category, setCategory] = useState<CategoryKey>('Length');
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('km');
  const [to, setTo] = useState('mi');
  const [picker, setPicker] = useState<'from' | 'to' | null>(null);
  const units = categories[category];
  const converted = useMemo(() => {
    const value = Number(amount.replace(',', '.'));
    if (!Number.isFinite(value)) return null;
    return convert(value, category, from, to);
  }, [amount, category, from, to]);

  const chooseCategory = (next: CategoryKey) => {
    setCategory(next);
    const nextUnits = categories[next];
    setFrom(nextUnits[0].short);
    setTo(nextUnits[1]?.short ?? nextUnits[0].short);
  };
  const unitName = (short: string) => units.find((unit) => unit.short === short)?.name ?? short;

  return (
    <Screen scroll>
      <PageHeader title="Convert" subtitle="Everyday units, all in one place" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
        {categoryNames.map((item) => {
          const active = category === item;
          return <Pressable key={item} onPress={() => chooseCategory(item)} style={[styles.categoryChip, { backgroundColor: active ? theme.colors.accent : theme.colors.surface, borderColor: active ? theme.colors.accent : theme.colors.border }]}>
            <Text style={{ color: active ? '#FFFFFF' : theme.colors.muted, fontWeight: '600', fontSize: 13 }}>{item}</Text>
          </Pressable>;
        })}
      </ScrollView>

      <Panel style={styles.inputPanel}>
        <Text style={[styles.fieldLabel, { color: theme.colors.muted }]}>From</Text>
        <View style={styles.inputRow}>
          <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" selectTextOnFocus
            accessibilityLabel="Amount to convert" placeholder="Enter amount" placeholderTextColor={theme.colors.muted}
            style={[styles.amountInput, { color: theme.colors.text }]} />
          <Pressable onPress={() => setPicker('from')} accessibilityRole="button" style={[styles.unitSelect, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Text style={[styles.unitShort, { color: theme.colors.text }]}>{from}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={theme.colors.muted} />
          </Pressable>
        </View>
        <Pressable onPress={() => { setFrom(to); setTo(from); }} accessibilityRole="button" accessibilityLabel="Swap units" style={[styles.swap, { backgroundColor: theme.colors.accentSoft }]}>
          <MaterialCommunityIcons name="swap-vertical" size={21} color={theme.colors.accent} />
        </Pressable>
        <Text style={[styles.fieldLabel, { color: theme.colors.muted }]}>To</Text>
        <Pressable onPress={() => setPicker('to')} style={[styles.outputRow, { backgroundColor: theme.colors.surfaceAlt }]}>
          <Text style={[styles.outputValue, { color: theme.colors.text }]} numberOfLines={1} adjustsFontSizeToFit>{converted === null ? '—' : new Intl.NumberFormat('en-US', { maximumSignificantDigits: settings.precision }).format(converted)}</Text>
          <View style={styles.outputUnit}>
            <Text style={[styles.unitShort, { color: theme.colors.text }]}>{to}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={theme.colors.muted} />
          </View>
        </Pressable>
      </Panel>

      <View style={[styles.infoCard, { backgroundColor: theme.colors.accentSoft }]}>
        <View style={[styles.infoIcon, { backgroundColor: theme.colors.surface }]}><MaterialCommunityIcons name="information-outline" size={19} color={theme.colors.accent} /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.infoTitle, { color: theme.colors.text }]}>{unitName(from)} to {unitName(to)}</Text>
          <Text style={[styles.infoBody, { color: theme.colors.muted }]}>Conversions are calculated offline using standard unit factors.</Text>
        </View>
      </View>

      <Modal visible={picker !== null} transparent animationType="fade" onRequestClose={() => setPicker(null)}>
        <Pressable onPress={() => setPicker(null)} style={styles.modalBackdrop}>
          <Pressable onPress={(event) => event.stopPropagation()} style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Choose a unit</Text>
            <ScrollView style={{ maxHeight: 400 }}>
              {units.map((unit) => <Pressable key={unit.short} onPress={() => {
                if (picker === 'from') setFrom(unit.short);
                if (picker === 'to') setTo(unit.short);
                setPicker(null);
              }} style={[styles.unitOption, { borderBottomColor: theme.colors.border }]}>
                <Text style={[styles.optionName, { color: theme.colors.text }]}>{unit.name}</Text>
                <Text style={[styles.optionShort, { color: theme.colors.muted }]}>{unit.short}</Text>
              </Pressable>)}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  categories: { gap: 8, paddingBottom: 18 },
  categoryChip: { borderWidth: 1, borderRadius: 22, paddingVertical: 10, paddingHorizontal: 15 },
  inputPanel: { padding: 20, marginTop: 2 },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', minHeight: 62, gap: 10 },
  amountInput: { flex: 1, fontSize: 28, fontWeight: '600', minWidth: 90, paddingVertical: 8 },
  unitSelect: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 14, paddingHorizontal: 12, minHeight: 42 },
  unitShort: { fontSize: 14, fontWeight: '700' },
  swap: { height: 40, width: 40, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginVertical: 14 },
  outputRow: { minHeight: 72, borderRadius: 16, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  outputValue: { flex: 1, fontSize: 27, fontWeight: '700', letterSpacing: -0.6 },
  outputUnit: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  infoCard: { flexDirection: 'row', gap: 12, alignItems: 'center', borderRadius: 18, padding: 16, marginTop: 18 },
  infoIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  infoTitle: { fontSize: 14, fontWeight: '700' },
  infoBody: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(13, 27, 24, 0.48)', justifyContent: 'center', padding: 28 },
  modalCard: { borderRadius: 22, padding: 18, maxHeight: '75%' },
  modalTitle: { fontSize: 19, fontWeight: '700', marginBottom: 12 },
  unitOption: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  optionName: { fontSize: 15, fontWeight: '500' },
  optionShort: { fontSize: 13 },
});
