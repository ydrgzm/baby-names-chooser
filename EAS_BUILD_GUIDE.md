# EAS Build Guide - Baby Names Chooser

## Step-by-Step Instructions

### Step 1: Create Expo Account (if you don't have one)
Visit: https://expo.dev/signup
- Create a free account (takes 1 minute)
- Verify your email

### Step 2: Open Terminal and Navigate to Project
```powershell
cd "D:\P Work\baby-names-chooser"
```

### Step 3: Login to EAS
```bash
eas login
```
Enter your Expo credentials when prompted.

### Step 4: Build APK
```bash
eas build --platform android --profile preview
```

This will:
1. ✅ Upload your code to Expo servers
2. ✅ Build the APK in the cloud (~5-10 minutes)
3. ✅ Give you a download link

### Step 5: Download Your APK
When the build completes, you'll see:
```
✔ Build successful
Download: https://expo.dev/artifacts/[your-build-id]
```

Click the link to download your APK!

---

## What Happens During Build

The terminal will show:
- Uploading project files
- Building in the cloud
- Progress updates
- Download link when done

**Estimated time**: 5-10 minutes

---

## Installing the APK on Your Phone

1. Download the APK from the link
2. Transfer to your Android phone
3. Enable "Install from unknown sources" in Settings
4. Tap the APK file to install
5. Open "Baby Names Chooser" app

---

## Build Configuration (Already Set Up)

Your `eas.json` is configured for:
- **Preview profile**: Generates APK (not AAB)
- **Internal distribution**: For testing
- **Android platform**: APK ready to install

---

## Troubleshooting

**"Not logged in"**
```bash
eas login
```

**"No credentials configured"**
- EAS will prompt you to generate automatically
- Just press Enter to continue

**"Build failed"**
```bash
eas build --platform android --profile preview --clear-cache
```

**Check build status**
- Visit: https://expo.dev/accounts/[your-username]/projects/baby-names-chooser/builds
- Or check in terminal output

---

## Commands Reference

```bash
# Login
eas login

# Build APK (preview)
eas build --platform android --profile preview

# Build APK (production)
eas build --platform android --profile production

# Check build status
eas build:list

# View build logs
eas build:view [build-id]

# Logout
eas logout
```

---

## APK Details

**Package name**: `com.babynames.chooser`
**Version**: 1.0.0
**Size**: ~50-60 MB (includes all 15,000+ names)
**Offline**: Works completely offline
**Minimum Android**: 5.0 (API 21)

---

## Next Steps After Download

1. ✅ Install APK on your Android device
2. ✅ Test all features (search, favorites, themes)
3. ✅ Share with friends/family
4. 🎉 Enjoy choosing baby names!

---

## Future Builds

To rebuild with changes:
```bash
# Make your changes to code
# Then rebuild:
eas build --platform android --profile preview
```

Each build gets a unique download link.

---

## Need Help?

- EAS Build Docs: https://docs.expo.dev/build/introduction/
- Expo Forums: https://forums.expo.dev/
- Check build logs in terminal or web dashboard

