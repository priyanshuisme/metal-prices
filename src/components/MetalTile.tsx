import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMetalPrice } from '../hooks/useMetalPrice';
import { MetalSymbol } from '../types/metal';
import { METALS, formatPrice, formatChange } from '../utils/metalData';
import { colors } from '../theme/colors';
import {
  GoldLoader,
  SilverLoader,
  PlatinumLoader,
  PalladiumLoader,
} from './MetalLoaders';

const { width } = Dimensions.get('window');
const TILE_SIZE = (width - 48) / 2; // 2 columns with padding

interface MetalTileProps {
  symbol: MetalSymbol;
  onPress: () => void;
}

const LoaderComponent: Record<MetalSymbol, React.FC<{ size?: number }>> = {
  XAU: GoldLoader,
  XAG: SilverLoader,
  XPT: PlatinumLoader,
  XPD: PalladiumLoader,
};

export const MetalTile: React.FC<MetalTileProps> = ({ symbol, onPress }) => {
  const { data, loading, error } = useMetalPrice(symbol);
  const metalInfo = METALS[symbol];
  const Loader = LoaderComponent[symbol];

  const isPositive = data ? data.ch >= 0 : true;
  const changeColor = isPositive ? colors.status.success : colors.status.error;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
      style={styles.container}
    >
      <LinearGradient
        colors={[colors.background.secondary, colors.background.tertiary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.icon}>{metalInfo.icon}</Text>
          <Text style={styles.symbol}>{symbol}</Text>
        </View>

        <Text style={styles.name}>{metalInfo.name}</Text>

        {loading ? (
          <View style={styles.loaderContainer}>
            <Loader size={50} />
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error loading</Text>
          </View>
        ) : data ? (
          <View style={styles.dataContainer}>
            <Text style={styles.price}>{formatPrice(data.price)}</Text>
            <View style={[styles.changeContainer, { backgroundColor: changeColor + '20' }]}>
              <Text style={[styles.change, { color: changeColor }]}>
                {formatChange(data.ch, data.chp)}
              </Text>
            </View>
          </View>
        ) : null}

        <View style={[styles.accent, { backgroundColor: metalInfo.color }]} />
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: TILE_SIZE,
    height: TILE_SIZE * 1.2,
    marginBottom: 16,
  },
  gradient: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 28,
  },
  symbol: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
    letterSpacing: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 12,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: colors.status.error,
    fontSize: 12,
  },
  dataContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 8,
  },
  changeContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
  accent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
});
