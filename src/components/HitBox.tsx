import React from 'react';
import { Dimensions, Platform, Pressable, StyleSheet } from 'react-native';
import { DESIGN_WIDTH } from './PhoneFrame';

export default function HitBox({ x, y, w, h, onPress }: { x: number; y: number; w: number; h: number; onPress: () => void }) {
  const { width } = Dimensions.get('window');
  const frameWidth = Platform.OS === 'web' ? Math.min(width * 0.92, 390) : Math.min(width, 390);
  const scale = frameWidth / DESIGN_WIDTH;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.box,
        {
          left: x * scale,
          top: y * scale,
          width: w * scale,
          height: h * scale,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
});
