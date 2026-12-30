# Auth Next.js

Full-stack authentication app built with **Next.js 16 (App Router)**, **TypeScript**, **MongoDB (Mongoose)**, **JWT (`httpOnly` cookies)**, **Brevo**, and **Tailwind CSS v4**.

## Features

- **Signup & Email Verification:** Registers users with `bcryptjs`-hashed passwords and sends a verification link via Brevo.
- **Login & Logout:** Authenticates credentials, stores a signed JWT (`1h` expiry) in an `httpOnly` cookie, and clears it on logout.
- **Forgot & Reset Password:** Sends time-limited password reset tokens via email and updates passwords securely.
- **Profile Pages:** Fetches authenticated user details (`GET /api/auth/user`) and supports dynamic profile routes (`/profile/[id]`) with Suspense streaming.
- **Route Protection:** Middleware redirects unauthenticated users away from protected routes and redirects logged-in users away from public auth routes.
- **Cross-Tab Auth Sync:** Uses `BroadcastChannel` (`AuthSync`) to keep open browser tabs synchronized on login and logout.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** MongoDB + Mongoose
- **Auth & Security:** `jsonwebtoken`, `bcryptjs`, `httpOnly` cookies
- **Email & UI Feedback:** `@getbrevo/brevo` (Brevo), `axios`, `react-hot-toast`

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your values:

   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   | --- | --- |
   | `MONGO_URI` | MongoDB connection string |
   | `TOKEN_SECRET` | Secret key used to sign and verify JWTs |
   | `DOMAIN` | Base app URL used in email links (e.g. `http://localhost:3000`) |
   | `MAIL_API_TOKEN` | Brevo transactional email API key |
   | `MAIL_USER` | *(Optional)* SMTP username (Mailtrap/Brevo SMTP fallback) |
   | `MAIL_PASS` | *(Optional)* SMTP password (Mailtrap/Brevo SMTP fallback) |

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Routes Overview

### Pages
- `/` — Home page (protected by middleware)
- `/signup` — User registration
- `/login` — User login
- `/verifyEmail` — Email verification handler (`?token=...`)
- `/forgotPassword` — Request password reset email
- `/resetPassword` — Set a new password (`?token=...`)
- `/profile` — Authenticated user actions & profile link
- `/profile/[id]` — Dynamic user profile view

### API Endpoints
- `POST /api/auth/signup` — Create user and send verification email
- `POST /api/auth/login` — Verify credentials and set `token` cookie
- `POST /api/auth/logout` — Clear `token` cookie
- `GET /api/auth/user` — Get current authenticated user from `token`
- `POST /api/auth/verifyEmail` — Validate email verification token
- `POST /api/auth/forgotPassword` — Send password reset email
- `POST /api/auth/resetPassword` — Validate reset token and update password
