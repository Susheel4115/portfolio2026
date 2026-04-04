# Susheel Kumar — Next.js Fullstack Portfolio

A modern fullstack portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Features glassmorphism UI, particle effects, authentication with analytics, and email notifications.

## Features

- **Glass morphism UI** — frosted glass cards, glowing borders, gradient backgrounds
- **Particle background** — animated floating particles in green/purple
- **Authentication** — GitHub OAuth, Google OAuth, and Guest login via NextAuth.js
- **Visitor analytics** — on every login, an email is sent to you with the visitor's name, email, browser, OS, device, and IP
- **Contact form** — sends messages to your email via Nodemailer
- **Responsive** — mobile-first design with smooth animations
- **SEO optimized** — proper metadata, Open Graph tags
- **TypeScript** — fully typed throughout

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | Next.js 14 (App Router)             |
| Language   | TypeScript                          |
| Styling    | Tailwind CSS + custom glass effects |
| Animation  | Framer Motion                       |
| Auth       | NextAuth.js (GitHub, Google, Guest) |
| Email      | Nodemailer (Gmail SMTP)             |
| Deployment | Vercel                              |

---

## Getting Started

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd nextjs-portfolio
npm install
```

### 2. Set Up Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Generate a secret: openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<paste-generated-secret>

# GitHub OAuth — https://github.com/settings/developers
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret

# Google OAuth — https://console.cloud.google.com/apis/credentials
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Email (Gmail App Password)
EMAIL_SERVER_USER=gopisusheelkumar@gmail.com
EMAIL_SERVER_PASSWORD=your-16-char-app-password
EMAIL_FROM=gopisusheelkumar@gmail.com
NOTIFY_EMAIL=gopisusheelkumar@gmail.com
```

### 3. Set Up OAuth Providers

#### GitHub OAuth App:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Set **Homepage URL** = `http://localhost:3000`
4. Set **Callback URL** = `http://localhost:3000/api/auth/callback/github`
5. Copy the Client ID and Client Secret to your `.env.local`

#### Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project (or use existing)
3. Enable "Google+ API" 
4. Create OAuth 2.0 credentials (Web Application)
5. Add **Authorized redirect URI** = `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env.local`

#### Gmail App Password (for sending emails):
1. Go to [Google Account > Security](https://myaccount.google.com/security)
2. Enable 2-Factor Authentication if not already
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate a new app password for "Mail"
5. Copy the 16-character password to `EMAIL_SERVER_PASSWORD`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Option A: One-Click Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project" and select your repo
4. Vercel auto-detects Next.js — no config needed
5. Add all environment variables from `.env.local` in the Vercel dashboard
6. **Update callback URLs** in GitHub/Google OAuth settings:
   - GitHub: `https://your-domain.vercel.app/api/auth/callback/github`
   - Google: `https://your-domain.vercel.app/api/auth/callback/google`
7. Update `NEXTAUTH_URL` in Vercel env vars to `https://your-domain.vercel.app`

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
# Follow prompts, then add env vars:
vercel env add NEXTAUTH_SECRET
vercel env add GITHUB_ID
# ... add all variables
vercel --prod
```

---

## Project Structure

```
nextjs-portfolio/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # NextAuth handler
│   │   ├── analytics/route.ts           # Login email notifications
│   │   └── contact/route.ts             # Contact form handler
│   ├── login/page.tsx                   # Login page
│   ├── layout.tsx                       # Root layout + metadata
│   ├── page.tsx                         # Home page
│   └── globals.css                      # Glass effects + particles
├── components/
│   ├── About.tsx                        # Hero section
│   ├── Contact.tsx                      # Contact form + map
│   ├── Footer.tsx                       # Footer
│   ├── Navbar.tsx                       # Glass navbar + session
│   ├── ParticleBackground.tsx           # Animated particles
│   ├── Projects.tsx                     # Project cards
│   ├── SessionProvider.tsx              # NextAuth wrapper
│   ├── Skills.tsx                       # Skill bars
│   └── Testimonials.tsx                 # CP profiles
├── lib/
│   ├── auth.ts                          # NextAuth config
│   └── data.ts                          # Portfolio data
├── public/
│   └── profile-pic.png                  # Your photo
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## How the Login Analytics Work

1. User visits `/login` and signs in (GitHub, Google, or Guest)
2. NextAuth's `signIn` callback fires in `lib/auth.ts`
3. It POSTs the user's info to `/api/analytics`
4. The analytics route parses browser/OS/device from the User-Agent
5. Nodemailer sends you a styled HTML email with all visitor details

## Learning Path (Next.js + Java)

Since you want to learn Next.js and Java for fullstack:

**Next.js (this project covers):**
- App Router (file-based routing in `/app`)
- Server vs Client components (`"use client"`)
- API Routes (`/app/api/*/route.ts`)
- NextAuth.js authentication
- Server-side rendering & static generation
- Image optimization with `next/image`

**Java (suggested next steps):**
- Build a Spring Boot REST API backend
- Replace the Nodemailer email route with a Java mail service
- Add a PostgreSQL database with Spring Data JPA
- Create a dashboard that stores login analytics in the DB
- Deploy the Java backend to Railway/Render alongside your Vercel frontend

---

## License

MIT — feel free to fork and customize!
