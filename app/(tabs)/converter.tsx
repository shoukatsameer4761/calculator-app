import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Image, ImageSourcePropType, ImageStyle, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { PageHeader, Panel, Screen } from '@/components/Screen';
import { SpringPressable } from '@/components/SpringPressable';
import { categories, CategoryKey, convert } from '@/lib/conversions';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

const categoryNames = Object.keys(categories) as CategoryKey[];
const categoryBirds: Record<CategoryKey, string> = {
  Length: 'Length', Weight: 'Weight', Temperature: 'Temperature', Volume: 'Volume', Speed: 'Speed', Area: 'Area',
};
const categoryArt: Record<CategoryKey, ImageSourcePropType> = {
  Length: require('../../assets/animals/rabbit.png'),
  Weight: require('../../assets/animals/bear.png'),
  Temperature: require('../../assets/animals/fox.png'),
  Volume: require('../../assets/animals/duck.png'),
  Speed: require('../../assets/animals/bird.png'),
  Area: require('../../assets/animals/turtle.png'),
};

export default function ConverterScreen() {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  const [category, setCategory] = useState<CategoryKey>('Length');
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('km');
  const [to, setTo] = useState('mi');
  const [picker, setPicker] = useState<'from' | 'to' | null>(null);
  const swapRotation = useSharedValue(0);
  const swapIconStyle = useAnimatedStyle(() => ({ transform: [{ rotateZ: `${swapRotation.value}deg` }] }));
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
      <PageHeader title="Convert" subtitle="Let's explore everyday units" />
      <View style={styles.categories}>
        {categoryNames.map((item) => {
          const active = category === item;
          return <SpringPressable key={item} onPress={() => chooseCategory(item)} style={[styles.categoryChip, { backgroundColor: active ? theme.colors.accentSoft : theme.colors.surface, borderColor: active ? theme.colors.accent : theme.colors.border }]}>
            <Text style={[styles.categoryLabel, { color: active ? theme.colors.text : theme.colors.muted }]} numberOfLines={2}>{categoryBirds[item]}</Text>
            <Image source={categoryArt[item]} resizeMode="contain" style={styles.categoryArt as ImageStyle} />
          </SpringPressable>;
        })}
      </View>

      <Panel style={styles.inputPanel}>
        <View style={styles.boxHeading}>
          <View style={[styles.stepDot, { backgroundColor: theme.colors.accentSoft }]}><Text style={[styles.stepDotText, { color: theme.colors.accent }]}>1</Text></View>
          <Text style={[styles.fieldLabel, { color: theme.colors.muted }]}>Convert from</Text>
        </View>
        <View style={[styles.amountBox, { backgroundColor: theme.colors.surfaceAlt, borderColor: theme.colors.border }]}>
          <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" selectTextOnFocus
            accessibilityLabel="Amount to convert" placeholder="Enter amount" placeholderTextColor={theme.colors.muted}
            style={[styles.amountInput, { color: theme.colors.text }]} />
          <SpringPressable onPress={() => setPicker('from')} accessibilityLabel={`Choose starting unit, currently ${from}`} style={[styles.unitSelect, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.unitShort, { color: theme.colors.text }]}>{from}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={theme.colors.muted} />
          </SpringPressable>
        </View>

        <View style={styles.swapDivider}>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
          <SpringPressable onPress={() => {
            swapRotation.value = withSpring(swapRotation.value === 0 ? 180 : 0, { damping: 12, stiffness: 190 });
            setFrom(to);
            setTo(from);
          }} accessibilityLabel="Swap units" style={[styles.swap, { backgroundColor: theme.colors.accent }]}>
            <Animated.View style={swapIconStyle}><MaterialCommunityIcons name="swap-vertical" size={22} color={theme.colors.onAccent} /></Animated.View>
          </SpringPressable>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
        </View>

        <View style={styles.boxHeading}>
          <View style={[styles.stepDot, { backgroundColor: theme.colors.sunshine }]}><Text style={[styles.stepDotText, { color: theme.colors.onSunshine }]}>2</Text></View>
          <Text style={[styles.fieldLabel, { color: theme.colors.muted }]}>Convert to</Text>
        </View>
        <View style={[styles.outputRow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Animated.Text key={`${converted}-${to}`} entering={FadeInDown.duration(180)} style={[styles.outputValue, { color: theme.colors.text }]} numberOfLines={1} adjustsFontSizeToFit>{converted === null ? '—' : new Intl.NumberFormat('en-US', { maximumSignificantDigits: settings.precision }).format(converted)}</Animated.Text>
          <SpringPressable onPress={() => setPicker('to')} accessibilityLabel={`Choose result unit, currently ${to}`} style={[styles.unitSelect, styles.outputUnitSelect, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Text style={[styles.unitShort, { color: theme.colors.text }]}>{to}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={theme.colors.muted} />
          </SpringPressable>
        </View>
      </Panel>

      <View style={[styles.infoCard, { backgroundColor: theme.colors.sky }]}>
        <View style={[styles.infoIcon, { backgroundColor: theme.colors.surface }]}><Image source={categoryArt[category]} resizeMode="contain" style={styles.infoArt as ImageStyle} /></View>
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
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, paddingBottom: 16 },
  categoryChip: { width: '31.5%', minHeight: 70, position: 'relative', overflow: 'hidden', justifyContent: 'flex-start', borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 11, paddingTop: 11, paddingBottom: 9 },
  categoryLabel: { maxWidth: '82%', fontSize: 12, lineHeight: 16, fontWeight: '700', zIndex: 1 },
  categoryArt: { position: 'absolute', width: 82, height: 55, right: -10, bottom: -3, opacity: 0.9 },
  inputPanel: { padding: 16, marginTop: 1, borderRadius: 24 },
  boxHeading: { minHeight: 28, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 8 },
  stepDot: { width: 25, height: 25, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  stepDotText: { fontSize: 12, fontWeight: '800' },
  fieldLabel: { fontSize: 13, fontWeight: '700' },
  amountBox: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 7, paddingHorizontal: 11, borderWidth: 1, borderRadius: 18 },
  amountInput: { flex: 1, fontSize: 25, fontWeight: '600', minWidth: 80, paddingVertical: 7 },
  unitSelect: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 13, paddingHorizontal: 10, minHeight: 42 },
  unitShort: { fontSize: 14, fontWeight: '700' },
  swapDivider: { height: 44, flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 1 },
  dividerLine: { height: 1, flex: 1 },
  swap: { height: 38, width: 38, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  outputRow: { minHeight: 68, borderRadius: 18, paddingVertical: 7, paddingHorizontal: 11, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  outputValue: { flex: 1, fontSize: 25, fontWeight: '700', letterSpacing: -0.6, paddingLeft: 3 },
  outputUnitSelect: { minHeight: 44 },
  infoCard: { flexDirection: 'row', gap: 12, alignItems: 'center', borderRadius: 18, padding: 14, marginTop: 15 },
  infoIcon: { width: 48, height: 48, borderRadius: 17, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  infoArt: { width: 72, height: 54 },
  infoTitle: { fontSize: 14, fontWeight: '700' },
  infoBody: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(13, 27, 24, 0.48)', justifyContent: 'center', padding: 28 },
  modalCard: { borderRadius: 22, padding: 18, maxHeight: '75%' },
  modalTitle: { fontSize: 19, fontWeight: '700', marginBottom: 12 },
  unitOption: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  optionName: { fontSize: 15, fontWeight: '500' },
  optionShort: { fontSize: 13 },
});
