# Expense Tracker App

A simple, offline-first expense tracking application built with React Native and Expo.

## Features

- ✅ Add expenses with title, amount, category, and date
- ✅ View all expenses grouped by date
- ✅ Filter expenses by category and date range (Today, This Week, All)
- ✅ Real-time totals: Daily, Weekly, and Overall spending
- ✅ Delete expenses with confirmation
- ✅ Offline storage using AsyncStorage
- ✅ Clean, modern UI with category color coding
- ✅ Form validation for expense entries

## Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **Expo Router** - File-based navigation
- **AsyncStorage** - Local data persistence
- **Context API** - Global state management

## Project Structure

```
Expense-Tracker/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout with navigation
│   ├── index.tsx          # Home screen
│   ├── add-expense.tsx    # Add expense screen
│   └── filter.tsx         # Filter screen
├── src/
│   ├── components/        # Reusable components
│   │   ├── ExpenseCard.tsx
│   │   ├── SummaryCard.tsx
│   │   └── LoadingSpinner.tsx
│   ├── contexts/          # State management
│   │   └── ExpenseContext.tsx
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── AddExpenseScreen.tsx
│   │   └── FilterScreen.tsx
│   ├── types/             # TypeScript types
│   │   └── expense.ts
│   ├── utils/             # Utility functions
│   │   ├── storage.ts
│   │   └── dateHelpers.ts
│   └── constants/         # App constants
│       └── categories.ts
└── assets/                # Images and icons
```

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation

1. Navigate to the project directory:
```bash
cd Expense-Tracker
```

2. Install dependencies (already done):
```bash
npm install
```

### Running the App

1. Start the development server:
```bash
npm start
```

Or with offline mode (if network issues):
```bash
npx expo start --offline
```

2. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Open on Android emulator/device
- `npm run ios` - Open on iOS simulator/device
- `npm run web` - Open in web browser
- `npm run reset` - Reset Metro bundler cache

## Testing the App

1. **Add Expense**: 
   - Tap "+ Add Expense" button
   - Fill in title, amount, select category
   - Submit to save

2. **View Expenses**:
   - Expenses are grouped by date
   - See daily and weekly totals
   - Swipe/tap to delete expenses

3. **Filter Expenses**:
   - Tap "Filter" button
   - Select date range (Today/This Week/All)
   - Select category or "All Categories"
   - Apply filter to view results

4. **Clear Filters**:
   - Tap "Clear" button on home screen
   - Or "Clear All" on filter screen

## Building for Deployment

### Android APK

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to Expo account:
```bash
eas login
```

3. Configure the build:
```bash
eas build:configure
```

4. Build APK for Android:
```bash
eas build -p android --profile preview
```

5. Download the APK from the provided link

### Alternative: Local Build

For local APK build without EAS:

1. Generate Android build:
```bash
npx expo prebuild
```

2. Build using Android Studio or:
```bash
cd android
./gradlew assembleRelease
```

The APK will be in `android/app/build/outputs/apk/release/`

### iOS Build

1. Build for iOS (requires macOS):
```bash
eas build -p ios --profile preview
```

2. Download and install via TestFlight or direct installation

## Data Storage

- All expenses are stored locally using `@react-native-async-storage/async-storage`
- Storage key: `@expense_tracker:data`
- Data persists between app sessions
- No internet connection required

## Categories

The app includes the following expense categories:
- Food
- Transport
- Entertainment
- Shopping
- Bills
- Healthcare
- Other

Each category has a unique color for easy identification.

## Currency

The app uses Indian Rupees (₹) as the default currency. To change:
1. Edit `src/components/ExpenseCard.tsx`
2. Edit `src/components/SummaryCard.tsx`
3. Replace `₹` with your preferred currency symbol

## Troubleshooting

### Metro bundler issues
```bash
npm run reset
```

### Clear AsyncStorage data
Add this code in the app and run once:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.clear();
```

### Build errors
```bash
npm install
npx expo install --fix
```

## Future Enhancements

- [ ] Export expenses to CSV/PDF
- [ ] Budget tracking and alerts
- [ ] Charts and analytics
- [ ] Multiple currency support
- [ ] Cloud backup
- [ ] Dark mode theme
- [ ] Recurring expenses

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please create an issue in the project repository.

---

Built with ❤️ using React Native and Expo
