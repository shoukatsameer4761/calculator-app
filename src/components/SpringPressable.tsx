import React, { ReactNode } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type SpringPressableProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress: React.ComponentProps<typeof Pressable>['onPress'];
  accessibilityRole?: React.ComponentProps<typeof Pressable>['accessibilityRole'];
  accessibilityLabel?: string;
  accessibilityHint?: string;
  disabled?: boolean;
};

export function SpringPressable({ children, style, onPress, accessibilityRole = 'button', accessibilityLabel, accessibilityHint, disabled }: SpringPressableProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return <AnimatedPressable
    accessibilityRole={accessibilityRole}
    accessibilityLabel={accessibilityLabel}
    accessibilityHint={accessibilityHint}
    disabled={disabled}
    onPress={onPress}
    onPressIn={() => { if (!disabled) scale.value = withSpring(0.94, { damping: 15, stiffness: 280 }); }}
    onPressOut={() => { scale.value = withSpring(1, { damping: 13, stiffness: 250 }); }}
    style={[style, animatedStyle]}>
    {children}
  </AnimatedPressable>;
}
