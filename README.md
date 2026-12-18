# VYBORA — GitHub + Firebase setup

## Files
- `index.html` — the complete VYBORA website.
- `firestore.rules` — user-private Firestore rules.

## 1. Create Firebase project
1. Open https://console.firebase.google.com/ in Chrome.
2. Create a project named VYBORA.
3. In Project Overview, add a Web app (`</>`).
4. Register it and copy the Firebase configuration object.

## 2. Enable sign-in
1. Build → Authentication → Get started.
2. Sign-in method → Email/Password → Enable → Save.

## 3. Create Firestore
1. Build → Firestore Database → Create database.
2. Choose a nearby location and create the database.
3. Open Rules, replace the rules with the contents of `firestore.rules`, then Publish.

## 4. Add Firebase config to index.html
Find `const firebaseConfig = {` and replace the four placeholder values with the exact values from your Firebase web app config:
- `apiKey`
- `authDomain`
- `projectId`
- `appId`

Keep the quotes and commas. Do not paste private service-account keys into the website.

## 5. GitHub Pages on Android Chrome
1. Open your `VYBORA.app` repository.
2. Upload/replace `index.html` in the repository root.
3. Add `firestore.rules` to the repository root (also publish the same rules in Firebase Console).
4. Commit changes.
5. Repository → Settings → Pages.
6. Choose Deploy from a branch → `main` → `/ (root)` → Save.
7. Wait for the Pages URL to appear, then open it.

## Music-source notes
- Search and preview playback use Apple's iTunes Search API.
- Apple preview clips are promotional content: stream them only, do not download/save/cache them, and keep the iTunes attribution/store link displayed in the app.
- The Spotify button opens Spotify search for the selected track. It does not stream Spotify audio inside VYBORA. Full Spotify playback requires Spotify's own supported authorization/player setup and account eligibility.
- VYBORA saves favourites, playlists and follows locally when signed out; after Firebase sign-in it syncs them to that user's Firestore document.
- Firebase web config is intended to be present in client apps. Protect data with the Firestore rules; never put service-account credentials in frontend code.
