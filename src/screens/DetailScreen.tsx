import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMetalPrice } from '../hooks/useMetalPrice';
import { METALS, formatPrice, formatChange } from '../utils/metalData';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../navigation/types';
import {
  GoldLoader,
  SilverLoader,
  PlatinumLoader,
  PalladiumLoader,
} from '../components/MetalLoaders';
import { MetalSymbol } from '../types/metal';

const { width } = Dimensions.get('window');

type DetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Detail'>;
type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

interface DetailScreenProps {
  navigation: DetailScreenNavigationProp;
  route: DetailScreenRouteProp;
}

const LoaderComponent: Record<MetalSymbol, React.FC<{ size?: number }>> = {
  XAU: GoldLoader,
  XAG: SilverLoader,
  XPT: PlatinumLoader,
  XPD: PalladiumLoader,
};

export const DetailScreen: React.FC<DetailScreenProps> = ({ navigation, route }) => {
  const { symbol } = route.params;
  const { data, loading, error, refetch } = useMetalPrice(symbol);
  const metalInfo = METALS[symbol];
  const Loader = LoaderComponent[symbol];

  useEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: colors.background.secondary,
      },
      headerTintColor: colors.text.primary,
      headerTitle: `${metalInfo.name} (${symbol})`,
    });
  }, [navigation, metalInfo, symbol]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Loader size={80} />
          <Text style={styles.loadingText}>Loading {metalInfo.name} data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load data</Text>
          <TouchableOpacity onPress={refetch} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isPositive = data.ch >= 0;
  const changeColor = isPositive ? colors.status.success : colors.status.error;

  const infoItems = [
    { label: 'Open', value: formatPrice(data.open_price) },
    { label: 'High', value: formatPrice(data.high_price) },
    { label: 'Low', value: formatPrice(data.low_price) },
    { label: 'Prev Close', value: formatPrice(data.prev_close_price) },
    { label: 'Bid', value: formatPrice(data.bid) },
    { label: 'Ask', value: formatPrice(data.ask) },
  ];

  const gramPrices = [
    { label: '24K', value: formatPrice(data.price_gram_24k) },
    { label: '22K', value: formatPrice(data.price_gram_22k) },
    { label: '21K', value: formatPrice(data.price_gram_21k) },
    { label: '20K', value: formatPrice(data.price_gram_20k) },
    { label: '18K', value: formatPrice(data.price_gram_18k) },
    { label: '16K', value: formatPrice(data.price_gram_16k) },
    { label: '14K', value: formatPrice(data.price_gram_14k) },
    { label: '10K', value: formatPrice(data.price_gram_10k) },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={metalInfo.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroSection}
        >
          <Text style={styles.heroIcon}>{metalInfo.icon}</Text>
          <Text style={styles.heroName}>{metalInfo.name}</Text>
          <Text style={styles.heroPrice}>{formatPrice(data.price)}</Text>
          <View style={[styles.heroChange, { backgroundColor: changeColor + '30' }]}>
            <Text style={[styles.heroChangeText, { color: changeColor }]}>
              {formatChange(data.ch, data.chp)}
            </Text>
          </View>
        </LinearGradient>

        {/* Market Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Market Information</Text>
          <View style={styles.infoGrid}>
            {infoItems.map((item, index) => (
              <View key={index} style={styles.infoItem}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Price per Gram */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price per Gram (INR)</Text>
          <View style={styles.gramGrid}>
            {gramPrices.map((item, index) => (
              <View key={index} style={styles.gramItem}>
                <Text style={styles.gramLabel}>{item.label}</Text>
                <Text style={styles.gramValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Exchange Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exchange Details</Text>
          <View style={styles.exchangeInfo}>
            <View style={styles.exchangeRow}>
              <Text style={styles.exchangeLabel}>Exchange:</Text>
              <Text style={styles.exchangeValue}>{data.exchange}</Text>
            </View>
            <View style={styles.exchangeRow}>
              <Text style={styles.exchangeLabel}>Symbol:</Text>
              <Text style={styles.exchangeValue}>{data.symbol}</Text>
            </View>
            <View style={styles.exchangeRow}>
              <Text style={styles.exchangeLabel}>Currency:</Text>
              <Text style={styles.exchangeValue}>{data.currency}</Text>
            </View>
          </View>
        </View>

        {/* Refresh Button */}
        <TouchableOpacity onPress={refetch} style={styles.refreshButton}>
          <Text style={styles.refreshText}>Refresh Data</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: colors.text.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: colors.status.error,
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: colors.accent.blue,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryText: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  heroSection: {
    padding: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  heroName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.background.primary,
    marginBottom: 8,
  },
  heroPrice: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.background.primary,
    marginBottom: 12,
  },
  heroChange: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  heroChangeText: {
    fontSize: 18,
    fontWeight: '600',
  },
  section: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  infoItem: {
    width: (width - 64) / 2,
    backgroundColor: colors.background.secondary,
    padding: 16,
    margin: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
  },
  gramGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  gramItem: {
    width: (width - 64) / 2,
    backgroundColor: colors.background.secondary,
    padding: 16,
    margin: 8,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  gramLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 6,
    fontWeight: '600',
  },
  gramValue: {
    fontSize: 16,
    color: colors.text.primary,
    fontWeight: '600',
  },
  exchangeInfo: {
    backgroundColor: colors.background.secondary,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  exchangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  exchangeLabel: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  exchangeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  refreshButton: {
    marginHorizontal: 24,
    backgroundColor: colors.accent.teal,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  refreshText: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
