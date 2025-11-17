GoalPe Mobile - Build Instructions
====================================

PREREQUISITES
-------------
1. Node.js 18+ installed
2. Expo account (sign up at expo.dev)
3. EAS CLI installed globally


SETUP COMMANDS (Run Once)
--------------------------
npm install -g eas-cli
npx create-expo-app goalpe-mobile --template blank
cd goalpe-mobile
npm install react-native-webview expo-constants expo-device expo-status-bar
eas login


CONFIGURE PROJECT
-----------------
1. Update app.json with your details
2. Update .env with your web app URL (e.g., https://yourapp.com)
3. Run: eas init
4. Copy the projectId from terminal into app.json extra.eas.projectId


CREATE ASSETS
-------------
Create placeholder assets (or use real ones):
- assets/icon.png (1024x1024)
- assets/splash.png (1284x2778)
- assets/adaptive-icon.png (1024x1024)
- assets/favicon.png (48x48)


BUILD APK (Development)
-----------------------
eas build --platform android --profile development

Wait for build to complete (~10-15 minutes)
Download APK from the URL provided or run:
eas build:list


BUILD AAB (Production - for Play Store)
----------------------------------------
eas build --platform android --profile production


CHANGE APP_URL FOR PRODUCTION
------------------------------
Update app.json:
"extra": {
  "appUrl": "https://your-production-url.com",
  "eas": { "projectId": "your-id" }
}


LOCAL BUILD (OPTIONAL - Advanced)
----------------------------------
expo prebuild
cd android
./gradlew assembleRelease
APK output: android/app/build/outputs/apk/release/app-release.apk


TROUBLESHOOTING
---------------
Error: "Metro bundler not starting"
  → Kill port 8081: npx kill-port 8081

Error: "WebView not loading"
  → Check APP_URL is accessible from phone
  → Ensure HTTPS (not HTTP) for production
  → Check CORS if using custom domain

Error: "Build failed on EAS"
  → Check build logs: eas build:list
  → Verify app.json syntax is valid JSON
  → Ensure package.json has correct react-native-webview version

Error: "Permission denied for microphone"
  → Ensure android.permissions in app.json includes RECORD_AUDIO
  → Rebuild app after adding permissions

Download APK directly:
  → Go to expo.dev → Projects → goalpe-mobile → Builds
  → Click latest build → Download APK


INSTALL APK ON DEVICE
---------------------
1. Transfer APK to phone via USB/AirDrop/Drive
2. Enable "Install from unknown sources" in Android settings
3. Tap APK file to install
4. Open GoalPe app


UPDATE APP URL WITHOUT REBUILD
-------------------------------
Update Constants.expoConfig in app.json "extra.appUrl" and rebuild
OR
Deploy new web app version (WebView loads latest automatically)


QUICK REFERENCE
---------------
Start dev server:     expo start
Build APK:            eas build -p android --profile development
Build AAB:            eas build -p android --profile production
Check builds:         eas build:list
View logs:            eas build:view [build-id]
Cancel build:         eas build:cancel [build-id]
