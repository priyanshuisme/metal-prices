import axios from 'axios';
import { MetalPrice } from '../types/metal';
import { fallbackData } from './fallbackData';

const BASE_URL = process.env.EXPO_PUBLIC_GOLDAPI_BASE_URL || 'https://www.goldapi.io/api';
const API_KEY = process.env.EXPO_PUBLIC_GOLDAPI_API_KEY || '';

class MetalApiService {
  private baseURL: string;
  private apiKey: string;

  constructor() {
    this.baseURL = BASE_URL;
    this.apiKey = API_KEY;
    
    // Debug: Check if env variables are loaded
    console.log('🔑 API Configuration:');
    console.log('Base URL:', this.baseURL);
    console.log('API Key:', this.apiKey ? `${this.apiKey.substring(0, 15)}...` : 'NOT SET');
  }

  async getMetalPrice(symbol: string): Promise<MetalPrice> {
    try {
      const url = `${this.baseURL}/${symbol}/INR`;
      console.log(`📡 Fetching ${symbol} from:`, url);
      
      const response = await axios.get<MetalPrice>(
        url,
        {
          headers: {
            'x-access-token': this.apiKey,
          },
        }
      );
      console.log(`✅ Fetched ${symbol} price:`, response.data.price);
      return response.data;
    } catch (error: any) {
      console.error(`❌ Error fetching ${symbol} price:`);
      console.error('Status:', error.response?.status);
      console.error('Message:', error.response?.data || error.message);
      
      if (error.response?.status === 403 || error.response?.status === 429) {
        console.warn(`⚠️ Using fallback data for ${symbol} due to API error`);
        return fallbackData[symbol];
      }
      
      throw error;
    }
  }

  async getAllMetalPrices(): Promise<{ [key: string]: MetalPrice }> {
    try {
      const symbols = ['XAU', 'XAG', 'XPT', 'XPD'];
      const promises = symbols.map(symbol => this.getMetalPrice(symbol));
      const results = await Promise.all(promises);
      
      return symbols.reduce((acc, symbol, index) => {
        acc[symbol] = results[index];
        return acc;
      }, {} as { [key: string]: MetalPrice });
    } catch (error) {
      console.error('Error fetching all metal prices:', error);
      throw error;
    }
  }
}

export const metalApi = new MetalApiService();
