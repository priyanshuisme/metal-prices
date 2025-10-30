import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface GoldLoaderProps {
  size?: number;
}

export const GoldLoader: React.FC<GoldLoaderProps> = ({ size = 40 }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const rotation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );

    const scale = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    rotation.start();
    scale.start();

    return () => {
      rotation.stop();
      scale.stop();
    };
  }, [rotateAnim, scaleAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.goldRing,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{ rotate }, { scale: scaleAnim }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.goldCenter,
          {
            width: size * 0.5,
            height: size * 0.5,
            borderRadius: size * 0.25,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      />
    </View>
  );
};

interface SilverLoaderProps {
  size?: number;
}

export const SilverLoader: React.FC<SilverLoaderProps> = ({ size = 40 }) => {
  const wave1 = useRef(new Animated.Value(0)).current;
  const wave2 = useRef(new Animated.Value(0)).current;
  const wave3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createWave = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      );

    const w1 = createWave(wave1, 0);
    const w2 = createWave(wave2, 500);
    const w3 = createWave(wave3, 1000);

    w1.start();
    w2.start();
    w3.start();

    return () => {
      w1.stop();
      w2.stop();
      w3.stop();
    };
  }, [wave1, wave2, wave3]);

  const createWaveStyle = (anim: Animated.Value) => ({
    opacity: anim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.8, 0.4, 0],
    }),
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.3, 1.5],
        }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.silverWave,
          { width: size, height: size, borderRadius: size / 2 },
          createWaveStyle(wave1),
        ]}
      />
      <Animated.View
        style={[
          styles.silverWave,
          { width: size, height: size, borderRadius: size / 2 },
          createWaveStyle(wave2),
        ]}
      />
      <Animated.View
        style={[
          styles.silverWave,
          { width: size, height: size, borderRadius: size / 2 },
          createWaveStyle(wave3),
        ]}
      />
    </View>
  );
};

interface PlatinumLoaderProps {
  size?: number;
}

export const PlatinumLoader: React.FC<PlatinumLoaderProps> = ({ size = 40 }) => {
  const bar1 = useRef(new Animated.Value(0.3)).current;
  const bar2 = useRef(new Animated.Value(0.5)).current;
  const bar3 = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    const createBounce = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      );

    const b1 = createBounce(bar1, 0);
    const b2 = createBounce(bar2, 150);
    const b3 = createBounce(bar3, 300);

    b1.start();
    b2.start();
    b3.start();

    return () => {
      b1.stop();
      b2.stop();
      b3.stop();
    };
  }, [bar1, bar2, bar3]);

  const barHeight = size * 0.6;

  return (
    <View style={[styles.container, { flexDirection: 'row', alignItems: 'flex-end' }]}>
      <Animated.View
        style={[
          styles.platinumBar,
          {
            width: size * 0.2,
            height: barHeight,
            transform: [{ scaleY: bar1 }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.platinumBar,
          {
            width: size * 0.2,
            height: barHeight,
            marginHorizontal: size * 0.15,
            transform: [{ scaleY: bar2 }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.platinumBar,
          {
            width: size * 0.2,
            height: barHeight,
            transform: [{ scaleY: bar3 }],
          },
        ]}
      />
    </View>
  );
};

interface PalladiumLoaderProps {
  size?: number;
}

export const PalladiumLoader: React.FC<PalladiumLoaderProps> = ({ size = 40 }) => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;
  const dot4 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createPulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );

    const d1 = createPulse(dot1, 0);
    const d2 = createPulse(dot2, 150);
    const d3 = createPulse(dot3, 300);
    const d4 = createPulse(dot4, 450);

    d1.start();
    d2.start();
    d3.start();
    d4.start();

    return () => {
      d1.stop();
      d2.stop();
      d3.stop();
      d4.stop();
    };
  }, [dot1, dot2, dot3, dot4]);

  const createDotStyle = (anim: Animated.Value) => ({
    opacity: anim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.3, 1, 0.3],
    }),
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0.8, 1.2, 0.8],
        }),
      },
    ],
  });

  const dotSize = size * 0.25;

  return (
    <View style={[styles.container, { flexDirection: 'row', flexWrap: 'wrap', width: size }]}>
      <Animated.View
        style={[
          styles.palladiumDot,
          { width: dotSize, height: dotSize, borderRadius: dotSize / 2, marginRight: size * 0.1, marginBottom: size * 0.1 },
          createDotStyle(dot1),
        ]}
      />
      <Animated.View
        style={[
          styles.palladiumDot,
          { width: dotSize, height: dotSize, borderRadius: dotSize / 2, marginBottom: size * 0.1 },
          createDotStyle(dot2),
        ]}
      />
      <Animated.View
        style={[
          styles.palladiumDot,
          { width: dotSize, height: dotSize, borderRadius: dotSize / 2, marginRight: size * 0.1 },
          createDotStyle(dot3),
        ]}
      />
      <Animated.View
        style={[
          styles.palladiumDot,
          { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
          createDotStyle(dot4),
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  goldRing: {
    position: 'absolute',
    borderWidth: 4,
    borderColor: colors.metal.gold.primary,
    shadowColor: colors.metal.gold.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  goldCenter: {
    backgroundColor: colors.metal.gold.primary,
    opacity: 0.6,
  },
  silverWave: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: colors.metal.silver.primary,
  },
  platinumBar: {
    backgroundColor: colors.metal.platinum.primary,
    borderRadius: 4,
    shadowColor: colors.metal.platinum.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  palladiumDot: {
    backgroundColor: colors.metal.palladium.primary,
    shadowColor: colors.metal.palladium.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 6,
  },
});
