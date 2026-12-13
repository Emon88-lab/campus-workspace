# AI-Assisted Development Log — Mini Project 5 & 6 (Campus Workspace)

**Course:** CSE-2340 | Software Development I  
**Project:** Campus Workspace: React SPA, Authentication and Cloud Notes  

---

## 1. Task Understanding
The goal was to extend the earlier Secure Login Portal and Notes application into a complete campus-facing React Single Page Application (MP5) and connect it to Firebase Authentication and Cloud Firestore (MP6).
- **MP5:** Build a responsive React + Vite SPA using React Router (`/`, `/login`, `/register`, `/dashboard`, `/notes`, and `*` fallback), reusable components, props/state management, and at least three ShadCN/ui components.
- **MP6:** Restrict access to authenticated, email-verified institutional users (`@ac.bd` / `*.ac.bd`), persist auth state across page refreshes, store personal notes in a single Firestore `notes` collection (`title`, `content`, `userId`, `createdAt`), enforce ownership and domain rules in Firestore Security Rules, and keep Firebase keys in `.env` (excluded from GitHub and ZIP).

---

## 2. AI Assistance Used
AI assistance was used during development to:
- Audit the existing MP5 codebase against every requirement in the MP5–MP6 specification.
- Generate `.env` and `.env.example` templates for Vite Firebase environment variables.
- Integrate the Firebase Web SDK (`src/firebase.js`), Firebase Authentication (`Register.jsx`, `Login.jsx`, `App.jsx`, `ProtectedRoute.jsx`), and real-time Firestore `notes` CRUD (`App.jsx`, `Notes.jsx`).
- Draft strict Firestore Security Rules (`firestore.rules`) and update `README.md` with setup, security, and deployment instructions.

All generated code was reviewed, understood, and verified with `npm run lint`, `npm run build`, and manual testing.

---

## 3. Implementation Decisions
- **Centralized Firebase Initialization:** Placed `initializeApp`, `auth`, and `db` in `src/firebase.js` using `import.meta.env.VITE_FIREBASE_*` so credentials stay in `.env` and are never hardcoded.
- **Verification-First Auth Flow:** After `createUserWithEmailAndPassword` and `sendEmailVerification` in `Register.jsx`, the user is immediately signed out (`signOut(auth)`) so unverified accounts cannot enter protected routes. `Login.jsx` and `App.jsx` both verify `user.emailVerified` and `@ac.bd` domain rules.
- **Single Firestore Collection (`notes`) Without Composite Index Overhead:** Queried `collection(db, 'notes')` with `where('userId', '==', user.uid)` using `onSnapshot`, and sorted notes by `createdAt` descending on the client to avoid requiring a manual composite index in Firestore while keeping real-time updates.
- **Strict Security Rules:** Enforced `request.auth != null`, `email_verified == true`, `@ac.bd` email regex, and `userId == request.auth.uid` on all read, create, update, and delete operations in `firestore.rules`.

---

## 4. Testing Performed
- **Build & Lint Verification:** Ran `npm run lint` (`oxlint`, 0 errors) and `npm run build` (`vite build`, succeeded cleanly).
- **Authentication & Domain Validation:** Tested registration and login validation with `@ac.bd` institutional emails (e.g., `iiuc.ac.bd`) and confirmed non-`ac.bd` emails are rejected.
- **Protected Routes & CRUD:** Verified `/dashboard` and `/notes` redirect unauthenticated users to `/login`, and tested email verification, login, page refresh persistence, note creation/editing/deletion, and sign-out.

---

## 5. One Error Investigated and Fixed
- **Issue:** In an SPA with Firebase Authentication, refreshing the browser on a protected route (`/dashboard` or `/notes`) initially causes `user` to be `null` before `onAuthStateChanged` finishes restoring the session, which would prematurely redirect a signed-in user to `/login`.
- **Fix:** Added an `authLoading` state initialized to `true` in `src/App.jsx` that is set to `false` only after the first `onAuthStateChanged` callback fires, and updated `src/components/ProtectedRoute.jsx` to display a loading state while `loading` is `true` before checking `!user`.

---

## 6. Personal Reflection
Building MP5 and MP6 together helped me understand how a React SPA separates UI routing and component state from backend authentication and database persistence. Using AI sped up boilerplate setup and Firebase integration, while reviewing the security rules, environment-variable handling, and auth-state lifecycle made it clear why client-side checks must always be backed by server-side Firestore Security Rules.
