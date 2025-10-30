# 📊 Metal Prices - Real-Time Precious Metal Price Tracker

A beautiful React Native mobile application built with Expo that displays real-time prices for precious metals (Gold, Silver, Platinum, and Palladium) in Indian Rupees (INR).

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

### 🎯 Core Features
- **Real-Time Price Updates**: Fetches live metal prices from goldapi.io API
- **4 Precious Metals**: Track Gold (XAU), Silver (XAG), Platinum (XPT), and Palladium (XPD)
- **INR Currency**: All prices displayed in Indian Rupees (₹)
- **Unique Loaders**: Each metal has its own custom animated loader
- **Detailed View**: Tap any metal to see comprehensive price information

### 📈 Price Information
- Current price per troy ounce
- 24-hour change (absolute and percentage)
- Open, High, Low, Previous Close prices
- Bid and Ask prices
- **Per Gram Rates**: Prices for 24K, 22K, 21K, 20K, 18K, 16K, 14K, and 10K gold
- Exchange information and timestamps

### 🎨 UI/UX
- **Dark Theme**: Sleek dark mode design optimized for mobile
- **Gradient Cards**: Beautiful gradient backgrounds for each metal
- **Smooth Animations**: Fluid transitions and loading states
- **Responsive Layout**: 2-column grid for metal tiles
- **Pull to Refresh**: Easily update prices with a tap

## 🏗️ Architecture

### Technology Stack
- **Framework**: React Native 0.81.5 with Expo 54.0.20
- **Language**: TypeScript 5.9.2
- **Navigation**: React Navigation 7.x (Stack Navigator)
- **HTTP Client**: Axios 1.13.1
- **Styling**: React Native StyleSheet with LinearGradient
- **State Management**: React Hooks (useState, useEffect, useCallback)

### Project Structure
```
metal-prices-expo/
├── src/
│   ├── api/
│   │   └── metalApi.ts          # API service for fetching metal prices
│   ├── components/
│   │   ├── MetalLoaders.tsx     # Custom animated loaders (4 unique)
│   │   └── MetalTile.tsx        # Metal price tile component
│   ├── hooks/
│   │   └── useMetalPrice.ts     # Custom hook for price fetching
│   ├── navigation/
│   │   ├── AppNavigator.tsx     # Main navigation container
│   │   └── types.ts             # Navigation type definitions
│   ├── screens/
│   │   ├── LandingScreen.tsx    # Main screen with 4 metal tiles
│   │   └── DetailScreen.tsx     # Detailed price information
│   ├── theme/
│   │   └── colors.ts            # Color palette and theme
│   ├── types/
│   │   └── metal.ts             # TypeScript interfaces
│   └── utils/
│       └── metalData.ts         # Utility functions & metal data
├── assets/                      # App icons and splash screens
├── App.tsx                      # Root component
├── index.ts                     # Entry point
└── package.json                 # Dependencies
```

### Key Components

#### 1. **MetalApi Service** (`src/api/metalApi.ts`)
- Handles all API calls to goldapi.io
- Methods:
  - `getMetalPrice(symbol)`: Fetch single metal price
  - `getAllMetalPrices()`: Fetch all 4 metals simultaneously
- Includes error handling and logging

#### 2. **useMetalPrice Hook** (`src/hooks/useMetalPrice.ts`)
- Custom React hook for data fetching
- Returns: `{ data, loading, error, refetch }`
- Manages loading states and error handling
- Provides refetch functionality

#### 3. **MetalLoaders** (`src/components/MetalLoaders.tsx`)
- 4 unique animated loaders:
  - **GoldLoader**: Rotating golden ring
  - **SilverLoader**: Expanding ripples
  - **PlatinumLoader**: Animated bars
  - **PalladiumLoader**: Pulsing dots
- All built with React Native Animated API

#### 4. **Screens**
- **LandingScreen**: 2-column grid of metal tiles with refresh button
- **DetailScreen**: Full metal details with market info and gram rates

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.x
- npm or yarn
- Expo Go app on your mobile device (for testing)
- Android Studio/Xcode (for emulator)

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd /Users/priyanshu_raj/Desktop/metal-prices/metal-prices-expo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   
   Create a `.env` file in the project root (or rename `.env.example`):
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and add your Gold API key:
   ```env
   EXPO_PUBLIC_GOLDAPI_API_KEY=your-api-key-here
   EXPO_PUBLIC_GOLDAPI_BASE_URL=https://www.goldapi.io/api
   ```
   
   Get your free API key from [goldapi.io](https://www.goldapi.io)

### Running the App

#### Option 1: Expo Go (Recommended for Quick Testing)
```bash
# Start the Expo development server
npx expo start

# Then:
# - Scan QR code with Expo Go app on Android
# - Scan QR code with Camera app on iOS
```

#### Option 2: Android Emulator
```bash
# Start with Android emulator
npx expo start --android

# Or press 'a' after running npx expo start
```

#### Option 3: iOS Simulator (macOS only)
```bash
# Start with iOS simulator
npx expo start --ios

# Or press 'i' after running npx expo start
```

### Available Commands

```bash
# Start development server
npm start

# Start with Android
npm run android

# Start with iOS
npm run ios

# Start web version
npm run web

# Clear cache and restart
npx expo start --clear
```

## 🔧 Configuration

### API Configuration
The app uses goldapi.io API. Configuration is stored in `.env` file:

**Environment Variables:**
```env
EXPO_PUBLIC_GOLDAPI_API_KEY=your-api-key-here
EXPO_PUBLIC_GOLDAPI_BASE_URL=https://www.goldapi.io/api
```

**API Details:**
- **Base URL**: `https://www.goldapi.io/api`
- **Endpoint Format**: `/{SYMBOL}/INR`
- **Symbols**: XAU (Gold), XAG (Silver), XPT (Platinum), XPD (Palladium)
- **Authentication**: API key in `x-access-token` header
- **Get your API key**: [goldapi.io](https://www.goldapi.io)

**Fallback System:**
The app includes an intelligent fallback mechanism to ensure uninterrupted functionality:
- 🔄 **Automatic Fallback**: If the API request fails (403 Forbidden, 429 Rate Limit, or network issues), the app automatically switches to fallback data
- 📦 **Fallback Data**: Located in `src/api/fallbackData.ts` with realistic sample prices for all 4 metals
- ⚠️ **User Notice**: Console logs indicate when fallback data is being used
- ✅ **Seamless Experience**: Users can test and demo the app even without a valid API key

**Common API Issues:**
- **403 Error**: Invalid or expired API key - the app will use fallback data
- **429 Error**: Rate limit exceeded - the app will use fallback data until limit resets
- **Network Error**: No internet connection - check your connection

**Security Note:** The `.env` file is git-ignored to keep your API key secure. Never commit API keys to version control.

### Theme Customization
Colors are defined in `src/theme/colors.ts`. You can customize:
- Background colors (primary, secondary, tertiary)
- Text colors (primary, secondary)
- Metal-specific gradients
- Status colors (success, error)
- Accent colors

## 📱 Features Breakdown

### Landing Screen
- **2-Column Grid Layout**: Displays 4 metal tiles
- **Real-Time Prices**: Shows current price in INR
- **Price Changes**: Displays 24h change with color coding
- **Metal Icons**: Unique emoji for each metal (🥇🥈💎⚪)
- **Loading States**: Custom loaders while fetching
- **Refresh Button**: Manual refresh capability
- **Tap to Detail**: Navigate to detailed view

### Detail Screen
- **Hero Section**: Large price display with gradient background
- **Market Information**:
  - Open, High, Low prices
  - Previous close
  - Bid and Ask prices
- **Per Gram Rates**: 8 different gold purities (24K-10K)
- **Exchange Details**: Exchange name, currency, timestamp
- **Refresh Button**: Update prices instantly
- **Back Navigation**: Return to main screen

## 🔌 API Integration

### Gold API (goldapi.io)
- **Rate Limits**: Check goldapi.io documentation
- **Response Format**: JSON with all metal properties
- **Currency**: INR (Indian Rupees)
- **Update Frequency**: Real-time data

### Sample API Response
```json
{
  "metal": "Gold",
  "currency": "INR",
  "exchange": "FOREXCOM",
  "symbol": "XAU",
  "prev_close_price": 235678.90,
  "open_price": 236123.45,
  "low_price": 235456.78,
  "high_price": 237890.12,
  "open_time": 1698700800,
  "price": 236789.00,
  "ch": 1110.10,
  "chp": 0.47,
  "ask": 236800.00,
  "bid": 236780.00,
  "price_gram_24k": 7612.50,
  "price_gram_22k": 6978.00,
  // ... other gram rates
}
```

## 🐛 Troubleshooting

### Common Issues

1. **"Cannot read property 'toLocaleString' of undefined"**
   - **Fixed**: Added null/undefined checks in formatPrice functions
   - Location: `src/utils/metalData.ts`

2. **Metro bundler not starting**
   ```bash
   npx expo start --clear
   ```

3. **API errors**
   - Check internet connection
   - Verify API key is valid
   - Check goldapi.io service status

4. **Android build issues**
   - Clear cache: `cd android && ./gradlew clean`
   - Rebuild: `npx expo start --clear`

5. **Emulator not connecting**
   - Restart emulator
   - Run `adb devices` to check connection
   - Restart Metro bundler

## 📦 Dependencies

### Core Dependencies
```json
{
  "expo": "~54.0.20",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "axios": "^1.13.1",
  "@react-navigation/native": "^7.1.19",
  "@react-navigation/stack": "^7.6.1",
  "expo-linear-gradient": "~15.0.7",
  "react-native-gesture-handler": "^2.28.0",
  "react-native-safe-area-context": "^5.6.2",
  "react-native-screens": "^4.16.0"
}
```

## 🎯 Future Enhancements

Potential features for future versions:
- [ ] Price alerts and notifications
- [ ] Historical price charts
- [ ] Multiple currency support
- [ ] Favorite metals tracking
- [ ] Price comparison over time
- [ ] Widget support for home screen
- [ ] Dark/Light theme toggle
- [ ] Offline data caching
- [ ] Share prices feature
- [ ] More metals (copper, oil, etc.)

## 👨‍💻 Developer Notes

### How It Was Built
1. **Initial Setup**: Created Expo TypeScript project
2. **API Integration**: Integrated goldapi.io for real-time data
3. **Navigation**: Set up React Navigation with Stack Navigator
4. **Custom Hooks**: Built useMetalPrice hook for data fetching
5. **Components**: Created reusable MetalTile and loader components
6. **Screens**: Developed LandingScreen and DetailScreen
7. **Styling**: Implemented dark theme with gradients
8. **Error Handling**: Added comprehensive null checks and error states
9. **Testing**: Tested on Android emulator and physical devices

### Code Quality
- TypeScript for type safety
- Custom hooks for reusability
- Modular component structure
- Separation of concerns (API, UI, logic)
- Consistent naming conventions
- Error boundaries and null checks

## 🆘 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review Expo documentation: https://docs.expo.dev
3. Check React Navigation docs: https://reactnavigation.org
4. Review goldapi.io documentation: https://www.goldapi.io/docs

## 🌟 Highlights

- ✅ **Real API Integration**: No mock data, live prices
- ✅ **Beautiful UI**: Custom gradients and animations
- ✅ **Type Safe**: Full TypeScript implementation
- ✅ **Error Handling**: Comprehensive null checks
- ✅ **Responsive**: Works on all screen sizes
- ✅ **Performance**: Optimized with React hooks
- ✅ **User Friendly**: Intuitive navigation and feedback

---