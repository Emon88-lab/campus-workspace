# Campus Workspace — Institutional React SPA & Cloud Notes

A lightweight, secure, and responsive online academic workspace built with **React**, **Vite**, **ShadCN/ui**, **Firebase Authentication**, and **Cloud Firestore**. Designed for university students (`@ac.bd` domain) to manage personal study notes in an isolated cloud environment.

---

## Student & Course Information

| Detail | Description |
| :--- | :--- |
| **Student Name** | Emam Hosaine Emon|
| **Student ID** | C253151 |
| **Course** | Software Development I (CSE-2340) |
| **Assessment** | Mini Project 5 & 6 (Combined Individual Submission) |
| **Institution** | International Islamic University Chittagong (IIUC) |
| **Department** | Computer Science and Engineering (CSE) |

---

## Live Deployment & Repository

- **Live Deployed Application:** [https://campus-workspace-uni.vercel.app/](https://campus-workspace-uni.vercel.app/)
- **GitHub Repository:** [https://github.com/Emon88-lab/campus-workspace](https://github.com/Emon88-lab/campus-workspace)

---

## Project Overview

**Campus Workspace** extends the earlier *Secure Login Portal and Notes* practical work into a complete campus-facing Single Page Application (SPA). It provides a public landing page introducing the platform, an institutional registration and sign-in flow restricted exclusively to verified `.ac.bd` email addresses, a private workspace overview dashboard, and a dedicated cloud notes manager with full CRUD (Create, Read, Update, Delete) capabilities.

---

## Core Features

### Part A — React Single Page Application (MP5)
- **Client-Side SPA Routing:** Built with **React Router** supporting seamless navigation across `/`, `/login`, `/register`, `/dashboard`, `/notes`, and a custom `*` 404 Not-Found page without full-page reloads.
- **Modular Component Architecture:** Structured with reusable UI and layout components (`Layout`, `Navbar`, `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, and `ProtectedRoute`) passing data and event handlers cleanly via props and React state.
- **ShadCN/ui & Responsive Design:** Uses ShadCN/ui primitives (`Button`, `Card`, `Input`, `Dialog`, `Alert`, `Label`, `Textarea`) styled with Tailwind CSS for a clean, restrained interface across both mobile and desktop screens.
- **Active Navigation Feedback:** Highlights the active route in the navigation bar and displays the signed-in user's institutional email alongside a working sign-out button.

### Part B — Firebase Authentication & Firestore (MP6)
- **Institutional Domain Enforcement (`@ac.bd`):** Validates email addresses in the UI and enforces domain restrictions at the database level so only verified institutional emails (e.g., `c253141@ugrad.iiuc.ac.bd`) can register, sign in, or access private data.
- **Mandatory Email Verification:** Automatically dispatches a verification email upon account creation and blocks unverified accounts from entering `/dashboard` or `/notes`.
- **Persistent Session & Route Protection:** Tracks Firebase Auth state changes across browser refreshes so valid users remain authenticated, while unauthenticated visitors are redirected to `/login`.
- **User-Isolated Cloud Notes (CRUD):** Stores notes in a single Firestore collection (`notes`) where users can create, view, edit, and delete only the documents linked to their own Firebase `UID`.

---

## Application Route Plan

| Path | Access Level | Component / Purpose |
| :--- | :--- | :--- |
| `/` | Public | `Home.jsx` — Campus Workspace landing page with sign-in and registration links |
| `/login` | Public | `Login.jsx` — Institutional user sign-in interface |
| `/register` | Public | `Register.jsx` — New `@ac.bd` account registration with email verification |
| `/dashboard` | Protected | `Dashboard.jsx` — Personal workspace welcome message and notes summary overview |
| `/notes` | Protected | `Notes.jsx` — Full CRUD interface to create, view, edit, and delete personal notes |
| `*` | Public Fallback | `NotFound.jsx` — Custom 404 page for invalid routes |

---

## Project Folder Structure

```text
campus-workspace/
├── public/
│   ├── _redirects
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/               # ShadCN/ui components (alert, button, card, dialog, input, label, textarea)
│   │   ├── Layout.jsx        # Shared application shell and wrapper
│   │   ├── Navbar.jsx        # Responsive navigation bar with active link & sign-out
│   │   ├── NoteForm.jsx      # Reusable form for adding and editing notes
│   │   ├── NoteItem.jsx      # Individual note card with edit/delete actions
│   │   ├── PageHeading.jsx   # Consistent page title and subtitle header
│   │   ├── ProtectedRoute.jsx# Auth & email-verification route guard
│   │   └── SummaryCard.jsx   # Dashboard overview metric card
│   ├── lib/
│   │   ├── utils.js          # Tailwind class merge utility
│   │   └── validate.js       # Institutional (@ac.bd) email & form validation helpers
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Notes.jsx
│   │   ├── NotFound.jsx
│   │   └── Register.jsx
│   ├── App.jsx               # Route definitions and auth state provider
│   ├── firebase.js           # Firebase Web SDK initialization
│   ├── index.css             # Global styles and Tailwind directives
│   └── main.jsx              # Application entry point
├── .env.example              # Sample environment variable placeholders
├── firestore.rules           # Production Firestore Security Rules
├── vercel.json               # SPA rewrite rules for Vercel hosting
├── package.json
├── README.md
└── AI_DEVELOPMENT_LOG.md
