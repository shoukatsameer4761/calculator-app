import * as Haptics from 'expo-haptics';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { PageHeader, Screen } from '@/components/Screen';
import { SpringPressable } from '@/components/SpringPressable';
import { calculateExpression, formatNumber } from '@/lib/calculate';
import { useAppStore } from '@/store/AppStore';
import { makeTheme } from '@/theme/theme';

type Key = { label: string; value: string; kind?: 'muted' | 'operator' | 'equals' | 'utility' };
const keyRows: Key[][] = [
  [{ label: 'AC', value: 'AC', kind: 'utility' }, { label: '(', value: '(' , kind: 'utility' }, { label: ')', value: ')', kind: 'utility' }, { label: '⌫', value: 'DEL', kind: 'utility' }],
  [{ label: '%', value: '%', kind: 'utility' }, { label: '±', value: 'SIGN', kind: 'utility' }, { label: '÷', value: '÷', kind: 'operator' }, { label: '×', value: '×', kind: 'operator' }],
  [{ label: '7', value: '7' }, { label: '8', value: '8' }, { label: '9', value: '9' }, { label: '−', value: '−', kind: 'operator' }],
  [{ label: '4', value: '4' }, { label: '5', value: '5' }, { label: '6', value: '6' }, { label: '+', value: '+', kind: 'operator' }],
  [{ label: '1', value: '1' }, { label: '2', value: '2' }, { label: '3', value: '3' }, { label: '=', value: '=', kind: 'equals' }],
  [{ label: '00', value: '00' }, { label: '0', value: '0' }, { label: '.', value: '.' }, { label: '↵', value: '=', kind: 'equals' }],
];

export default function CalculatorScreen() {
  const { settings, addHistory } = useAppStore();
  const theme = makeTheme(settings.theme);
  const [expression, setExpression] = useState('');
  const [memory, setMemory] = useState(0);
  const [error, setError] = useState('');

  const preview = useMemo(() => {
    if (!expression || /[+−×÷.(]$/.test(expression)) return '';
    try { return formatNumber(calculateExpression(expression), settings.precision); } catch { return ''; }
  }, [expression, settings.precision]);

  const haptic = () => {
    if (settings.haptics) void Haptics.selectionAsync().catch(() => undefined);
  };
  const evaluate = () => {
    if (!expression) return;
    try {
      const result = calculateExpression(expression);
      const formatted = formatNumber(result, settings.precision);
      addHistory(expression, formatted);
      setExpression(String(result));
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to calculate');
    }
  };

  const press = (key: Key) => {
    haptic();
    setError('');
    const current = expression;
    if (key.value === 'AC') { setExpression(''); return; }
    if (key.value === 'DEL') { setExpression(current.slice(0, -1)); return; }
    if (key.value === '=') { evaluate(); return; }
    if (key.value === 'SIGN') {
      const match = current.match(/(-?\d*\.?\d+%?)$/);
      if (match?.index !== undefined) {
        const start = match.index;
        const token = match[0];
        setExpression(current.slice(0, start) + (token.startsWith('-') ? token.slice(1) : `-${token}`));
      } else if (!current) setExpression('-');
      return;
    }
    if (['+', '−', '×', '÷'].includes(key.value)) {
      if (!current && key.value !== '−') return;
      if (/[+−×÷.]$/.test(current)) setExpression(`${current.slice(0, -1)}${key.value}`);
      else setExpression(`${current}${key.value}`);
      return;
    }
    if (key.value === '.') {
      const lastNumber = current.split(/[+−×÷()%]/).pop() ?? '';
      if (lastNumber.includes('.')) return;
      setExpression(`${current}${lastNumber ? '.' : '0.'}`);
      return;
    }
    if (key.value === '%') {
      if (/[\d)]$/.test(current)) setExpression(`${current}%`);
      return;
    }
    if (key.value === '(') {
      setExpression(/[\d)]$/.test(current) ? `${current}×(` : `${current}(`);
      return;
    }
    if (key.value === ')') {
      const opens = (current.match(/\(/g) ?? []).length;
      const closes = (current.match(/\)/g) ?? []).length;
      if (opens > closes && /[\d)%]$/.test(current)) setExpression(`${current})`);
      return;
    }
    if (/^\d/.test(key.value) && /\)$/.test(current)) setExpression(`${current}×${key.value}`);
    else setExpression(`${current}${key.value}`);
  };

  const memoryAction = (action: 'MC' | 'MR' | 'M+' | 'M-') => {
    haptic();
    if (action === 'MC') setMemory(0);
    if (action === 'MR') setExpression(`${expression}${String(memory)}`);
    if (action === 'M+' || action === 'M-') {
      try {
        const value = expression ? calculateExpression(expression) : 0;
        setMemory((current) => current + (action === 'M+' ? value : -value));
      } catch { setError('Enter a valid value for memory'); }
    }
  };

  return (
    <Screen contentStyle={styles.screen}>
      <PageHeader title="Calyndo" subtitle="Pip's math corner · numbers made fun" />
      <Animated.View entering={FadeInDown.duration(360)} style={[styles.display, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <View style={styles.displayTop}>
          <Text style={[styles.displayHint, { color: theme.colors.muted }]} numberOfLines={1}>{expression ? 'Expression' : 'Your calculation'}</Text>
          {memory !== 0 ? <Text style={[styles.displayHint, { color: theme.colors.accent }]}>M {formatNumber(memory, settings.precision)}</Text> : null}
        </View>
        <Text style={[styles.expression, { color: theme.colors.text }]} numberOfLines={1} adjustsFontSizeToFit>{expression ? expression.replace(/×/g, '×').replace(/÷/g, '÷') : '0'}</Text>
        <View style={styles.resultRow}>
          <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text>
          <Text style={[styles.result, { color: theme.colors.accent }]} numberOfLines={1} adjustsFontSizeToFit>{preview ? `= ${preview}` : ''}</Text>
        </View>
      </Animated.View>
      <View style={styles.memoryRow}>
        {(['MC', 'MR', 'M+', 'M-'] as const).map((item) => (
          <SpringPressable key={item} onPress={() => memoryAction(item)} style={[styles.memoryKey, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Text style={[styles.memoryText, { color: theme.colors.accent }]}>{item}</Text>
          </SpringPressable>
        ))}
      </View>
      <View style={styles.keypad}>
        {keyRows.map((row, rowIndex) => <View style={styles.keyRow} key={rowIndex}>
          {row.map((key) => {
            const accent = key.kind === 'equals' || key.kind === 'operator';
            const utility = key.kind === 'utility';
            const backgroundColor = key.kind === 'equals' ? theme.colors.sunshine : accent ? theme.colors.accentSoft : utility ? theme.colors.surfaceAlt : theme.colors.surface;
            const color = key.kind === 'equals' ? theme.colors.onSunshine : accent || utility ? theme.colors.accent : theme.colors.text;
            return <SpringPressable key={`${key.value}-${key.label}`} accessibilityRole="button" accessibilityLabel={key.label === '⌫' ? 'Delete last digit' : key.label}
              onPress={() => press(key)} style={[styles.key, { backgroundColor, borderColor: theme.colors.border }]}>
              <Text style={[styles.keyText, { color }, key.kind === 'equals' && styles.equalsText]}>{key.label}</Text>
            </SpringPressable>;
          })}
        </View>)}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, paddingBottom: 10 },
  display: { minHeight: 148, borderRadius: 26, borderWidth: 1, padding: 20, justifyContent: 'space-between' },
  displayTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  displayHint: { fontSize: 13, maxWidth: '85%' },
  expression: { fontSize: 36, fontWeight: '600', textAlign: 'right', marginTop: 16, letterSpacing: -1 },
  resultRow: { minHeight: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  result: { fontSize: 17, fontWeight: '600', flexShrink: 1 },
  error: { fontSize: 12, flexShrink: 1 },
  memoryRow: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  memoryKey: { flex: 1, borderRadius: 12, minHeight: 34, justifyContent: 'center', alignItems: 'center' },
  memoryText: { fontSize: 12, fontWeight: '700' },
  keypad: { flex: 1, justifyContent: 'space-between', gap: 8 },
  keyRow: { flexDirection: 'row', gap: 8, flex: 1 },
  key: { flex: 1, minHeight: 42, borderRadius: 18, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  keyText: { fontSize: 22, fontWeight: '600' },
  equalsText: { fontSize: 25 },
});
