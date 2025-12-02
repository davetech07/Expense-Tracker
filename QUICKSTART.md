# Quick Start Guide - Expense Tracker

## 🚀 Get Started in 3 Steps

### Step 1: Start the App
```bash
cd Expense-Tracker
npm start
```

### Step 2: Open on Your Phone
- Install **Expo Go** app from Play Store or App Store
- Scan the QR code shown in terminal
- App will load on your phone

### Step 3: Start Tracking Expenses!
- Tap "+ Add Expense" to add your first expense
- Fill in details and submit
- View your spending summaries

## 📱 Quick App Tour

### Home Screen
- See total spending at the top
- View daily and weekly summaries
- List of all expenses grouped by date
- Swipe or tap × to delete expenses

### Add Expense
- Enter expense title (e.g., "Lunch")
- Enter amount
- Select category (Food, Transport, etc.)
- Pick date (default is today)
- Tap "Add Expense"

### Filter Expenses
- Tap "Filter" button
- Choose date range:
  - Today
  - This Week
  - All Time
- Select specific category or all categories
- Tap "Apply Filter"

## 🔧 Development Commands

```bash
# Start development server
npm start

# Start with cache cleared
npm run reset

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## 📦 Building for Distribution

### Quick Build (APK for Android)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build APK
eas build -p android --profile preview
```

Wait 10-15 minutes, then download APK from the link provided.

## 🎯 Key Features

✅ **Offline First** - Works without internet
✅ **Fast & Lightweight** - Under 15MB
✅ **Smart Filtering** - Filter by date and category
✅ **Auto Calculations** - Daily, weekly, and total spending
✅ **Data Persistence** - All data saved locally
✅ **Beautiful UI** - Color-coded categories

## 📝 Sample Expenses to Try

1. **Breakfast** - ₹150 - Food
2. **Uber ride** - ₹85 - Transport
3. **Movie ticket** - ₹300 - Entertainment
4. **Groceries** - ₹1250 - Shopping
5. **Electricity bill** - ₹2100 - Bills

## 🐛 Troubleshooting

### App won't start?
```bash
npm run reset
```

### QR code not working?
- Make sure phone and computer are on same WiFi
- Or use tunnel mode: `npx expo start --tunnel`

### Build failed?
```bash
npm install
npx expo install --fix
```

## 📚 Full Documentation

- **README.md** - Complete feature documentation
- **DEPLOYMENT.md** - Detailed deployment guide
- **overview.md** - Original project specifications

## 💡 Tips

1. **Add expenses daily** for accurate tracking
2. **Use filters** to analyze spending patterns
3. **Backup regularly** if you plan to reinstall
4. **Choose the right category** for better insights

## 🎨 Customization

### Change Currency
Edit these files and replace `₹`:
- `src/components/ExpenseCard.tsx`
- `src/components/SummaryCard.tsx`

### Add New Categories
Edit `src/constants/categories.ts`

### Change Colors
Edit `src/constants/categories.ts` for category colors

## 🆘 Need Help?

1. Check **README.md** for detailed docs
2. Review **DEPLOYMENT.md** for build issues
3. Check error messages in terminal
4. Make sure all dependencies are installed

## ✨ What's Next?

- [ ] Test all features
- [ ] Add some sample expenses
- [ ] Try filtering by category
- [ ] Build and share with friends
- [ ] Collect feedback for improvements

---

**Happy Expense Tracking!** 💰📊
