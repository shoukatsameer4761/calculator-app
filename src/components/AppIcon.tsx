import React from 'react';
import { StyleSheet, Text } from 'react-native';

const symbols = {
  'calculator-variant': '▦',
  'swap-horizontal': '↔',
  history: '◷',
  'tune-variant': '⚙',
  'delete-outline': '⌫',
  'chevron-down': '⌄',
  'swap-vertical': '↕',
  'theme-light-dark': '◐',
  'white-balance-sunny': '☀',
  'moon-waning-crescent': '☾',
  vibrate: '〰',
  numeric: '123',
} as const;

export type AppIconName = keyof typeof symbols;

export function AppIcon({ name, size = 20, color }: { name: AppIconName; size?: number; color: string }) {
  return <Text accessible={false} style={[styles.icon, { color, fontSize: size, lineHeight: size * 1.25 }]}>{symbols[name]}</Text>;
}

const styles = StyleSheet.create({
  icon: { includeFontPadding: false, textAlign: 'center', fontWeight: '600' },
});
