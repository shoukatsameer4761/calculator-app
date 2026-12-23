# Google Play release checklist

## Identity and build

- [ ] Confirm the public brand name **Calyndo** and check trademark/domain availability.
- [ ] Confirm `com.sameer447.calyndo` is the package ID intended for the owner’s Play Console account. Package IDs cannot be changed after the first Play release.
- [ ] Confirm the EAS project in `app.json` belongs to the release owner; link the correct Expo account before building.
- [ ] Increment `version` and Android `versionCode` for each release.
- [ ] Produce a signed production AAB with `npx eas build --platform android --profile production`.
- [ ] Install and manually check the release build on a physical Android device, including the Play icon, themed icon, splash screen, all three bird buddies, touch motion, calculator, conversions, history persistence, dark mode, and back navigation.
- [ ] Upload the AAB to an internal or closed testing track and address all Play Console pre-launch report findings.

## Main store listing

- [ ] Copy the name, short description, and full description from `PLAY_STORE_LISTING.md`.
- [ ] Upload `assets/play-store-icon-512.png` and `assets/feature-graphic.jpg`.
- [ ] Capture and upload four actual 1,080 × 1,920 phone screenshots from the release candidate.
- [ ] Supply a monitored developer support email and public privacy-policy URL. Do not submit with the documentation placeholders.
- [ ] Publish the repository-root `privacy.html` through GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`), replace its developer/contact placeholders, then verify the public HTTPS page before adding its URL to Play Console.
- [ ] Set the category to Tools; complete contact details, content rating, target audience, and Data safety declarations.
- [ ] Confirm countries, free/paid status, ads declaration, and release track.

## Asset specifications

- **Play listing icon:** 512 × 512 px, 32-bit PNG with alpha allowed, maximum 1,024 KB.
- **Feature graphic:** 1,024 × 500 px, JPEG or 24-bit PNG without alpha.
- **Phone screenshots:** 2–8 PNG/JPEG images per device type, each side 320–3,840 px, max 8 MB each. Four portrait images at 1,080 × 1,920 px are recommended for app discovery.
- **Screenshots:** Show the actual current UI, keep text readable, and remove unrelated notifications/status-bar clutter.
- **Tablet screenshots:** Optional for this phone-first release; provide at least four if a tablet listing is prepared.

Specifications checked against Google Play Console Help on 18 December 2026. Recheck before submission because Play Console requirements can change.
