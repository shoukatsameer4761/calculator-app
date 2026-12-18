# Calcora

An offline-first calculator and unit converter built with Expo, React Native, and TypeScript.

## Included

- Calculator with arithmetic precedence, parentheses, percent, memory keys, and calculation history.
- Offline length, weight, temperature, volume, speed, and area conversions.
- On-device history and preferences, light/dark themes, haptic feedback, and selectable result precision.
- EAS profiles for internal APKs and production Android App Bundles.

## Run locally

```sh
npm install
npx expo start
```

Open the project on an Android device or emulator. To check TypeScript, run `npm run typecheck`.

## Build for Google Play

1. Confirm the app name and the Android package ID `com.sameer447.calcora` in `app.json`. The package ID is fixed after the first Play Store release.
2. Sign in to Expo and initialize/link an EAS project with `npx eas login` and `npx eas init`.
3. Create the signed Android App Bundle with `npx eas build --platform android --profile production`.
4. Upload the resulting `.aab` in Play Console and complete the store listing, screenshots, content rating, and Data safety form.

Calcora does not use accounts, ads, analytics, network APIs, or remote storage. Calculations, preferences, and history stay on the device. Review the current Play Console policy forms and provide any required support and privacy-policy URLs before submission.
