# EdTechra Kids Academy — Phase 1 Homepage

A premium, hand-painted storybook-style children's educational homepage built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Firebase** (`edtechra-kids-academy`).

---

## Features (Phase 1)

- **Hand-Painted Storybook Design**: Warm ivory (`#FFF9EF`), cream (`#FFF4DB`), and pastel palette with high-resolution watercolor/gouache illustrations.
- **Homepage Sections**:
  - **Header**: Minimal navigation, EdTechra Kids Academy branding, botanical accents, and prepared Profile button.
  - **Hero Section**: Main heading, tagline (`Learn • Explore • Play • Grow`), smooth-scrolling `Explore →` CTA, and storybook character illustration.
  - **Learning Categories**: Four illustrated subject entry cards (*English*, *Mathematics*, *Science*, *Digital World*) with a friendly "Coming Soon" modal.
  - **Explore Our Learning World**: Panoramic hot-air balloon & storybook castle banner with secondary `Explore` CTA.
  - **Footer**: Minimal branding, About, Contact, Privacy Policy, and copyright.
- **Firebase Integration** (Spark Plan safe — no paid services enabled):
  - **Firebase Hosting**: Configured in `firebase.json` and `.firebaserc`.
  - **Cloud Firestore**: Reads published homepage content from `home_content/main` with automatic local fallback (`src/data/fallbackHomeContent.ts`).
  - **Firebase Authentication**: Auth state listener prepared in `src/firebase/auth.ts` for Phase 2.
  - **Firebase Storage**: Asset URL resolver prepared in `src/firebase/storage.ts` with local `/assets/` fallback.
- **PWA Support**: Includes `public/manifest.json`, `public/sw.js`, and app icons (`192x192`, `512x512`, `apple-touch-icon`).

---

## Environment Variables

Copy `.env.example` to `.env.local` and provide your Firebase Web App credentials:

| Variable | Description |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain (`edtechra-kids-academy.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID (`edtechra-kids-academy`) |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket (`edtechra-kids-academy.firebasestorage.app`) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Cloud Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Google Analytics measurement ID (optional) |

---

## Local Development

```bash
npm install
npm run dev
```

To type-check and build for production:

```bash
npm run typecheck
npm run build
```

---

## Firebase Setup & Deployment

1. **Enable Cloud Firestore (Spark Free Tier)**:
   - Open the [Firebase Console](https://console.firebase.google.com/project/edtechra-kids-academy/firestore) and create the default Firestore database in production mode (no Blaze plan required).
   - Create collection `home_content` with document ID `main` using the structure in `seed/home_content_main.json` (ensure `published: true`).
2. **Deploy Firestore Security Rules**:
   ```bash
   npx firebase-tools deploy --only firestore:rules --project edtechra-kids-academy
   ```
3. **Deploy Frontend to Firebase Hosting**:
   ```bash
   npm run build
   npx firebase-tools deploy --only hosting --project edtechra-kids-academy
   ```

> **Note on Firebase Storage**: Newer Firebase projects may require upgrading to the Blaze plan before provisioning a default Storage bucket. To stay strictly on the **Spark plan**, all homepage illustrations are served from `public/assets/` on Firebase Hosting, while `src/firebase/storage.ts` is ready for future Storage integration.
"# Edtechra-Kids-Accedemy" 
