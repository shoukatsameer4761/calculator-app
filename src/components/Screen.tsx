import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { cancelAnimation, Easing, FadeInRight, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useAppStore } from '@/store/AppStore';
import { getCompanion } from '@/theme/companions';
import { makeTheme } from '@/theme/theme';

function WoodlandBackdrop() {
  const woodlandArt = [
    { source: require('../../assets/animals/bird.png'), style: styles.artTopLeft },
    { source: require('../../assets/animals/rabbit.png'), style: styles.artTopRight },
    { source: require('../../assets/animals/fox.png'), style: styles.artMiddleLeft },
    { source: require('../../assets/animals/bear.png'), style: styles.artMiddleRight },
    { source: require('../../assets/animals/turtle.png'), style: styles.artBottomLeft },
    { source: require('../../assets/animals/duck.png'), style: styles.artBottomRight },
  ];

  return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
    <View style={[styles.artGlow, styles.glowTop, { backgroundColor: '#D9EBCF' }]} />
    <View style={[styles.artGlow, styles.glowBottom, { backgroundColor: '#F8E8C9' }]} />
    {woodlandArt.map(({ source, style }, index) => <Image
      key={index}
      source={source}
      resizeMode="contain"
      style={[styles.backdropAnimal, style]}
    />)}
  </View>;
}

export function Screen({ children, scroll = false, contentStyle }: React.PropsWithChildren<{ scroll?: boolean; contentStyle?: ViewStyle }>) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <WoodlandBackdrop />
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
      <View style={styles.headerActions}>
        <BirdBuddy />
        {action}
      </View>
    </View>
  );
}

function BirdBuddy() {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  const companion = getCompanion(settings.companion);
  const bob = useSharedValue(0);
  const tilt = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bob.value }, { rotateZ: `${tilt.value}deg` }],
  }));

  React.useEffect(() => {
    bob.value = withRepeat(withSequence(
      withTiming(-3, { duration: 900, easing: Easing.inOut(Easing.quad) }),
      withTiming(0, { duration: 900, easing: Easing.inOut(Easing.quad) }),
    ), -1);
    tilt.value = withRepeat(withSequence(
      withTiming(-4, { duration: 900, easing: Easing.inOut(Easing.quad) }),
      withTiming(0, { duration: 900, easing: Easing.inOut(Easing.quad) }),
    ), -1);
    return () => {
      cancelAnimation(bob);
      cancelAnimation(tilt);
    };
  }, [bob, tilt]);

  return <Animated.View
    accessible
    accessibilityRole="image"
    accessibilityLabel={`${companion.name}, Calyndo's bird buddy`}
    entering={FadeInRight.duration(320)}
    style={[styles.buddy, { backgroundColor: theme.colors.sunshine }, animatedStyle]}>
    <Text style={styles.buddyBird}>{companion.bird}</Text>
  </Animated.View>;
}

export function Panel({ children, style }: React.PropsWithChildren<{ style?: ViewStyle }>) {
  const { settings } = useAppStore();
  const theme = makeTheme(settings.theme);
  return <View style={[styles.panel, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, style]}>{children}</View>;
}

export const styles = StyleSheet.create({
  safe: { flex: 1 },
  artGlow: { position: 'absolute', width: 210, height: 210, borderRadius: 105, opacity: 0.22 },
  glowTop: { top: -135, right: -70 },
  glowBottom: { bottom: -135, left: -85 },
  backdropAnimal: { position: 'absolute', width: 142, height: 94, opacity: 0.17 },
  artTopLeft: { top: 15, left: -42, transform: [{ rotate: '-14deg' }] },
  artTopRight: { top: 80, right: -51, transform: [{ rotate: '13deg' }] },
  artMiddleLeft: { top: '40%', left: -59, transform: [{ rotate: '9deg' }] },
  artMiddleRight: { top: '53%', right: -61, transform: [{ rotate: '-11deg' }] },
  artBottomLeft: { bottom: 52, left: -47, transform: [{ rotate: '-12deg' }] },
  artBottomRight: { bottom: 25, right: -46, transform: [{ rotate: '12deg' }] },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 18 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 22, minHeight: 54, gap: 8 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  buddy: { width: 48, height: 48, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  buddyBird: { fontSize: 26 },
  title: { fontSize: 29, lineHeight: 34, fontWeight: '700', letterSpacing: -0.7 },
  subtitle: { fontSize: 14, marginTop: 5 },
  panel: { borderWidth: 1, borderRadius: 24, padding: 18 },
});
