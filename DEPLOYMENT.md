# Deployment Guide - Expense Tracker App

This guide covers deploying the Expense Tracker app for testing and distribution (without Play Store/App Store).

## Prerequisites

- Expo account (free): https://expo.dev/signup
- EAS CLI installed globally
- Android device or iOS device for testing

## Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

## Step 2: Login to Expo

```bash
eas login
```

Enter your Expo credentials.

## Step 3: Configure EAS Build

The project already has `eas.json` configured with three profiles:
- **development**: For development builds with debugging
- **preview**: For testing (APK for Android)
- **production**: For final release

## Step 4: Build Android APK

### For Testing (Preview Build)

```bash
eas build -p android --profile preview
```

This creates an APK file that can be installed directly on Android devices.

### For Production

```bash
eas build -p android --profile production
```

## Step 5: Monitor Build Progress

1. After running the build command, you'll see a link to the build page
2. Open the link to monitor progress
3. Build typically takes 10-20 minutes

## Step 6: Download and Install

1. Once build completes, download the APK from the Expo dashboard
2. Transfer APK to your Android device
3. Enable "Install from Unknown Sources" in Android settings
4. Tap the APK file to install

## Building iOS (Requires macOS)

### For Testing

```bash
eas build -p ios --profile preview
```

### Install on iOS Device

1. Download the `.ipa` file from Expo dashboard
2. Use tools like:
   - **AltStore** (no jailbreak needed)
   - **Sideloadly** (Windows/Mac)
   - **Xcode** (Mac only)

## Alternative: Local Build (Without EAS)

### Android Local Build

1. Generate native code:
```bash
npx expo prebuild
```

2. Build using Gradle:
```bash
cd android
./gradlew assembleRelease
```

3. Find APK at:
```
android/app/build/outputs/apk/release/app-release.apk
```

### Sign the APK (Required for distribution)

1. Generate keystore:
```bash
keytool -genkeypair -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. Configure signing in `android/app/build.gradle`:
```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file('my-release-key.keystore')
            storePassword 'your-password'
            keyAlias 'my-key-alias'
            keyPassword 'your-password'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            ...
        }
    }
}
```

3. Build signed APK:
```bash
cd android
./gradlew assembleRelease
```

## Distribution Methods (Without Play Store)

### 1. Direct APK Installation
- Share APK file via:
  - Email
  - Cloud storage (Google Drive, Dropbox)
  - File sharing apps
  - USB transfer

### 2. Self-Hosted Distribution
- Upload APK to your website
- Users download and install
- Add QR code for easy access

### 3. Firebase App Distribution
```bash
npm install -g firebase-tools
firebase login
firebase apps:sdkconfig
```

Then distribute via Firebase console.

### 4. TestFlight (iOS)
- Upload to TestFlight
- Share test link with users
- No App Store submission needed

### 5. Expo Updates (OTA)
Keep using Expo for Over-The-Air updates:
```bash
eas update --branch production
```

## Testing Checklist

Before distributing, test:

- [ ] Add expense functionality
- [ ] Delete expense functionality
- [ ] Filter by category
- [ ] Filter by date range
- [ ] View totals (daily, weekly, overall)
- [ ] Data persistence (close and reopen app)
- [ ] Form validation
- [ ] Navigation between screens
- [ ] Different device sizes
- [ ] Low storage scenario

## App Size Optimization

Current strategies already applied:
- Using Expo Router for efficient navigation
- Minimal dependencies
- No heavy libraries

Expected APK size: ~10-15 MB

## Version Management

Update version before each build in `app.json`:
```json
{
  "expo": {
    "version": "1.0.0"
  }
}
```

Also update `android.versionCode` for Android:
```json
{
  "expo": {
    "android": {
      "versionCode": 1
    }
  }
}
```

## Common Build Issues

### Issue: Build fails with "Unsupported SDK version"
**Solution**: Update `expo` in package.json
```bash
npm install expo@latest
```

### Issue: "eas-cli not found"
**Solution**: Install globally
```bash
npm install -g eas-cli
```

### Issue: Android build fails
**Solution**: Check Java version
```bash
java -version
```
Required: Java 11 or higher

### Issue: Network timeout during build
**Solution**: Try again or use local build

## Security Considerations

1. **Don't commit sensitive keys**: Add to `.gitignore`:
   - `*.keystore`
   - `google-services.json`
   - `.env` files

2. **Use environment variables** for sensitive data

3. **Enable ProGuard** for Android release builds (already configured)

## Updating the App

### Method 1: Over-The-Air (OTA) with Expo
```bash
eas update --branch production
```
Users get updates without reinstalling.

### Method 2: New APK Build
Build and redistribute new APK for major updates.

## Documentation for Users

Include in your distribution:

1. **Installation Instructions**
   - Enable "Unknown Sources"
   - Download APK
   - Install and open

2. **User Guide**
   - How to add expenses
   - How to filter
   - How to delete

3. **Support Contact**
   - Email or support page
   - FAQ section

## Final Steps

1. ✅ Test thoroughly on multiple devices
2. ✅ Build production APK
3. ✅ Test the production build
4. ✅ Create installation guide
5. ✅ Distribute to users
6. ✅ Collect feedback
7. ✅ Plan updates

## Useful Commands Reference

```bash
# Start development
npm start

# Build preview APK
eas build -p android --profile preview

# Build production APK
eas build -p android --profile production

# Build for iOS
eas build -p ios --profile preview

# Check build status
eas build:list

# Push OTA update
eas update --branch production

# View build logs
eas build:view [BUILD_ID]
```

## Support Resources

- Expo Documentation: https://docs.expo.dev
- EAS Build: https://docs.expo.dev/build/introduction/
- React Native Docs: https://reactnative.dev/docs/getting-started

---

Your app is now ready for deployment! 🚀
