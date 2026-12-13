# Campus Workspace (IIUC CSE-2340 Mini Project 5 & 6)

A React single-page application (SPA) for IIUC students to register and sign in using their institutional `@ac.bd` email address, verify their email, and manage personal study notes stored in Cloud Firestore. Built with Vite, React, React Router, Tailwind CSS v4, ShadCN/ui, and Firebase.

## Features
- **Institutional Authentication (Firebase Auth):**
  - Registration and login restricted to `@ac.bd` email addresses (including subdomains such as `student@iiuc.ac.bd`).
  - Automatic email verification sent on registration; only verified users can access `/dashboard` and `/notes`.
  - Persistent authentication state (`onAuthStateChanged`) across browser refreshes and a working sign-out action.
- **Protected Workspace:**
  - `/dashboard` and `/notes` redirect unauthenticated or unverified users to `/login`.
  - Dashboard displays summary cards (total notes, latest note, added today) and the 3 most recent notes.
- **Cloud Notes CRUD (Firestore):**
  - Personal notes stored in a single Firestore collection (`notes`) with `title`, `content`, `userId`, and `createdAt`.
  - Add, view, edit (dialog), and delete (confirm dialog) notes, scoped strictly to the signed-in user's UID.
- **Responsive UI & Navigation:**
  - Shared layout with active-route highlighting, user email display, sign-out button, and mobile menu toggle.
  - Built with ShadCN/ui components (`Button`, `Card`, `Input`, `Label`, `Textarea`, `Alert`, `Dialog`).

## Routes
| Path | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/dashboard` | Dashboard | Protected (verified `@ac.bd` user) |
| `/notes` | Notes | Protected (verified `@ac.bd` user) |
| `*` | Not Found | Public fallback |

## Installation & Local Development
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` (see Environment Variables below).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build and lint:
   ```bash
   npm run lint
   npm run build
   ```

## Environment Variables
Copy `.env.example` to `.env` in the project root and fill in your Firebase Web App credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
> **Note:** `.env` is listed in `.gitignore` and must never be committed to GitHub or included in the submission ZIP.

## Firebase Configuration
1. Create a project in the [Firebase Console](https://console.firebase.google.com/) and register a Web App (`</>`) to obtain the `firebaseConfig` values for `.env`.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. In **Firestore Database**, create a database. The app uses a single collection named `notes` with documents containing:
   - `title` (String)
   - `content` (String)
   - `userId` (String — Firebase Auth UID)
   - `createdAt` (Firestore Timestamp)

## Firestore Security Rules
The project includes [`firestore.rules`](./firestore.rules). Publish these rules in **Firestore Database → Rules** so only authenticated, email-verified `@ac.bd` users can read or modify their own notes:
```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    function isVerifiedAcBdUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches('^[^@\\s]+@([^@\\s]+\\.)?ac\\.bd$');
    }

    match /notes/{noteId} {
      allow read, delete: if isVerifiedAcBdUser()
        && resource.data.userId == request.auth.uid;

      allow create: if isVerifiedAcBdUser()
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt is timestamp;

      allow update: if isVerifiedAcBdUser()
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.content is string;
    }
  }
}
```

## Deployment
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA Routing:** `vercel.json` rewrites all routes to `/index.html` so refreshing on `/dashboard` or `/notes` does not return a 404. (For Netlify, add `public/_redirects` with `/* /index.html 200`.)
- **Environment Variables on Host:** Add all six `VITE_FIREBASE_*` variables from `.env` in your hosting provider's Environment Variables settings before deploying.
- **Post-Deploy Verification:** Test registration, email verification, login, page refresh on protected routes, note CRUD, and sign-out on the live URL.
