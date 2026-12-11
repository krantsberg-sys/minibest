# MiniBest

Quick mini-games with personal bests (8 languages, gentle ads, no streak pressure).

- `docs/` – the web game (GitHub Pages serves this folder) and the privacy policy at `/privacy/`
- `app/` – Capacitor 8 Android wrapper + AdMob bridge
- `.github/workflows/android.yml` – builds the Android app

## Web
Settings → Pages → Deploy from branch `main`, folder `/docs`.

## Android builds (Actions → "Android build" → Run workflow)
- **debug**: APK for your phone, Google test ads only.
- **release**: signed AAB for Google Play, real ads. Needs:
  - Variables: `ADMOB_APP_ID`, `AD_BANNER`, `AD_INTERSTITIAL`, `AD_REWARDED`
  - Secrets: `MINIBEST_KEYSTORE_B64`, `MINIBEST_KEYSTORE_PASSWORD`, `MINIBEST_KEY_ALIAS`, `MINIBEST_KEY_PASSWORD`

Package name: `com.krantsberg.minibest`.
