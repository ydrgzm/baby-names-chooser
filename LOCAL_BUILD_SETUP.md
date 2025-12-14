# Local Android Build Setup

## Prerequisites Installation

### Step 1: Install Java JDK 17

**Download JDK 17:**
- Visit: https://adoptium.net/temurin/releases/?version=17
- Download: Windows x64 JDK (.msi installer)
- Run the installer
- ✅ Check "Set JAVA_HOME variable"
- ✅ Check "Add to PATH"

**Verify Installation:**
```powershell
java -version
```
Should show: `openjdk version "17.x.x"`

### Step 2: Set Environment Variables (if not set automatically)

**PowerShell (Admin):**
```powershell
# Set JAVA_HOME
[System.Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot", "Machine")

# Add to PATH
$path = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
[System.Environment]::SetEnvironmentVariable("Path", "$path;%JAVA_HOME%\bin", "Machine")
```

**Restart your terminal** after setting environment variables.

### Step 3: Install Android SDK (Optional but Recommended)

If you don't have Android Studio:

1. **Download Android Command Line Tools:**
   - Visit: https://developer.android.com/studio#command-line-tools-only
   - Download: Windows command line tools

2. **Extract to:** `C:\Android\cmdline-tools`

3. **Set ANDROID_HOME:**
```powershell
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Android", "Machine")
```

4. **Install SDK:**
```bash
cd C:\Android\cmdline-tools\bin
.\sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
```

---

## Build APK After Setup

Once Java is installed:

```bash
cd "D:\P Work\baby-names-chooser\android"
.\gradlew assembleRelease
```

APK will be at:
```
D:\P Work\baby-names-chooser\android\app\build\outputs\apk\release\app-release.apk
```

---

## Troubleshooting

**"JAVA_HOME is set to an invalid directory"**
- Verify Java is installed: `java -version`
- Check JAVA_HOME: `echo $env:JAVA_HOME`
- Should point to: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`

**"Android SDK not found"**
- Install Android Studio OR
- Install command line tools (see Step 3 above)

**"gradlew: command not found"**
- Make sure you're in the `android` directory
- Use `.\gradlew` (with dot-backslash)

---

## Estimated Time

- Java install: ~5 minutes
- Android SDK (if needed): ~15 minutes
- APK build: ~5-10 minutes

**Total**: 10-30 minutes depending on setup needed

