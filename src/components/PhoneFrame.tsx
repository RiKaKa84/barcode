import React from 'react';
import { Dimensions, Image, ImageSourcePropType, Platform, StyleSheet, View } from 'react-native';

export const DESIGN_WIDTH = 375;
export const DESIGN_HEIGHT = 812;
export const FRAME_RATIO = DESIGN_WIDTH / DESIGN_HEIGHT;

export default function PhoneFrame({ source, children }: { source: ImageSourcePropType; children?: React.ReactNode }) {
  const { width } = Dimensions.get('window');
  const frameWidth = Platform.OS === 'web' ? Math.min(width * 0.92, 390) : Math.min(width, 390);
  const frameHeight = frameWidth / FRAME_RATIO;

  return (
    <View style={styles.page}>
      <View
        style={[
          styles.phone,
          {
            width: frameWidth,
            height: frameHeight,
            borderRadius: Platform.OS === 'web' ? 28 : 0,
          },
        ]}
      >
        <Image source={source} resizeMode="contain" style={{ width: frameWidth, height: frameHeight }} />
        <View style={StyleSheet.absoluteFill}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F5F5F5',
  },
  phone: {
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
});
