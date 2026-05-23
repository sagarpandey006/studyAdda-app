# StudyAdda Mobile Wrapper

This is an Expo React Native app for StudyAdda. The home screen loads the StudyAdda website inside a full-screen WebView.

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
```

## Run

```bash
npm run start
```

You can then open the app in:

- Android emulator/device (`npm run android`)
- iOS simulator/device (`npm run ios`)
- Web (`npm run web`)

## Lint

```bash
npm run lint
```

## Project Notes

- Main app route: `app/(tabs)/index.tsx`
- URL loaded in WebView: `https://studyadda.me`
- Web favicon configured via `app.json` to use `assets/branding/studyadda-favicon-32.png`

## Build Release APK From GitHub Actions

This repository includes a workflow at `.github/workflows/build-apk.yml`.

How to use:

1. Push your latest code to GitHub.
2. Open the repository on GitHub.
3. Go to Actions -> Build Release APK -> Run workflow.
4. After success, open the workflow run.
5. Download artifact named `studyadda-release-apk`.

The downloaded file is a release APK generated at:

- `studyAdda/android/app/build/outputs/apk/release/*.apk`
