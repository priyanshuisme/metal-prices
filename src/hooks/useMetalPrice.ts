import { useState, useEffect, useCallback } from 'react';
import { metalApi } from '../api/metalApi';
import { MetalPrice, MetalSymbol } from '../types/metal';

interface UseMetalPriceResult {
  data: MetalPrice | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const useMetalPrice = (symbol: MetalSymbol): UseMetalPriceResult => {
  const [data, setData] = useState<MetalPrice | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const price = await metalApi.getMetalPrice(symbol);
      console.log(`Fetched ${symbol} price:`, price);
      setData(price);
    } catch (err) {
      console.error(`Error fetching ${symbol}:`, err);
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [symbol]);

  useEffect(() => {
    fetchPrice();
  }, [fetchPrice]);

  const refetch = useCallback(() => {
    fetchPrice();
  }, [fetchPrice]);

  return { data, loading, error, refetch };
};
