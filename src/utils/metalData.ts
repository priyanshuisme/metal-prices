import { MetalInfo, MetalSymbol } from '../types/metal';
import { colors } from '../theme/colors';

export const METALS: Record<MetalSymbol, MetalInfo> = {
  XAU: {
    symbol: 'XAU',
    name: 'Gold',
    color: colors.metal.gold.primary,
    gradientColors: colors.metal.gold.gradient,
    icon: '🥇',
  },
  XAG: {
    symbol: 'XAG',
    name: 'Silver',
    color: colors.metal.silver.primary,
    gradientColors: colors.metal.silver.gradient,
    icon: '🥈',
  },
  XPT: {
    symbol: 'XPT',
    name: 'Platinum',
    color: colors.metal.platinum.primary,
    gradientColors: colors.metal.platinum.gradient,
    icon: '💎',
  },
  XPD: {
    symbol: 'XPD',
    name: 'Palladium',
    color: colors.metal.palladium.primary,
    gradientColors: colors.metal.palladium.gradient,
    icon: '⚪',
  },
};

export const formatPrice = (price: number | undefined | null): string => {
  if (price === undefined || price === null || isNaN(price)) {
    return '₹0.00';
  }
  return `₹${price.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatChange = (change: number | undefined | null, changePercent: number | undefined | null): string => {
  if (change === undefined || change === null || isNaN(change) || 
      changePercent === undefined || changePercent === null || isNaN(changePercent)) {
    return '+0.00 (+0.00%)';
  }
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)} (${sign}${changePercent.toFixed(2)}%)`;
};
