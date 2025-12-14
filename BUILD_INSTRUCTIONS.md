# How to Build APK for Baby Names Chooser

## Option 1: EAS Build (Cloud - Recommended & Easiest)

### Step 1: Create Expo Account
1. Visit https://expo.dev/signup
2. Create a free account

### Step 2: Login to EAS
```bash
cd "D:\P Work\baby-names-chooser"
eas login
```
Enter your Expo credentials.

### Step 3: Build APK
```bash
eas build --platform android --profile preview
```

This will:
- Upload your code to Expo's servers
- Build the APK in the cloud (takes ~5-10 minutes)
- Give you a download link when complete

**Pros**: 
- No Android Studio required
- Fast and easy
- Works on any computer

**Cons**:
- Requires internet
- Requires Expo account (free)

---

## Option 2: Local Build with Android Studio

### Prerequisites
- Android Studio installed
- Java JDK 17+
- Android SDK

### Step 1: Generate Native Code
```bash
cd "D:\P Work\baby-names-chooser"
npx expo prebuild --platform android
```

### Step 2: Build APK with Gradle
```bash
cd android
.\gradlew assembleRelease
```

The APK will be at:
```
android\app\build\outputs\apk\release\app-release.apk
```

**Pros**:
- Fully offline
- Complete control

**Cons**:
- Requires Android Studio setup
- Larger download (Android SDK)
- More complex

---

## Quick Start: EAS Build (5 minutes)

```bash
# 1. Login (one-time)
eas login

# 2. Build APK
eas build --platform android --profile preview

# 3. Wait for build to complete (~5-10 minutes)
# 4. Download APK from the link provided
```

---

## APK Size & Performance

**Expected APK size**: ~50-60 MB
- Includes React Native
- 15,000+ names bundled
- All dependencies

**Performance**:
- Fast offline search
- Smooth scrolling (FlashList)
- Works without internet

---

## Testing the APK

Once built:
1. Transfer APK to your Android phone
2. Enable "Install from unknown sources" in Settings
3. Tap the APK file to install
4. Open "Baby Names Chooser" app

---

## App Signing (Optional for Production)

For Google Play Store:
1. Generate keystore:
```bash
eas credentials
```

2. Build production APK:
```bash
eas build --platform android --profile production
```

---

## Troubleshooting

**"Expo account required"**
- Run `eas login` first
- Create account at https://expo.dev/signup

**"Android SDK not found"** (local build)
- Install Android Studio
- Set ANDROID_HOME environment variable

**"Build failed"**
- Check `eas build --platform android --profile preview --clear-cache`
- Review error logs

---

## Summary

**Fastest method**: EAS Build (cloud)
```bash
eas login
eas build --platform android --profile preview
```

Download link will appear in terminal when done! 🎉

