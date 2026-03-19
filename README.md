# RoleReady — AI-Powered Job Description Writer

> Write better, bias-free, ATS-optimized job descriptions in 30 seconds.

![RoleReady](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)

## 🚀 Features

- **AI-Powered Generation** — Google Gemini creates professional JDs from simple inputs
- **Bias-Free Language** — Automatically avoids gendered, ableist, and exclusionary language
- **ATS-Optimized** — Structured with keywords that pass applicant tracking systems
- **Multi-Step Form** — Clean wizard for job title, seniority, culture, skills, and preferences
- **Export Options** — Copy to clipboard or download as .docx
- **Dashboard** — Save, search, edit, and manage all your generated JDs
- **Usage Limits** — Free tier (5/mo) with Pro ($49/mo) and Team ($99/mo) plans
- **Authentication** — Clerk-powered auth with protected routes
- **Payments** — Stripe subscription checkout with webhook sync
- **Blog** — SEO-optimized static blog posts for organic traffic

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS 4 |
| Auth | Clerk |
| Payments | Stripe |
| Database | Supabase |
| AI | Google Gemini API (gemini-1.5-flash) |
| Hosting | Vercel |

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Accounts: [Clerk](https://clerk.com), [Supabase](https://supabase.com), [Stripe](https://stripe.com), [Google AI Studio](https://aistudio.google.com)

### 1. Clone & Install

```bash
git clone <repo-url>
cd roleready
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your API keys:

```bash
cp .env.example .env.local
```

### 3. Set Up Supabase

Create these tables in your Supabase project:

```sql
-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_user_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'team')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Job descriptions table
CREATE TABLE job_descriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  job_title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage tracking table
CREATE TABLE usage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  month TEXT NOT NULL,
  generation_count INTEGER DEFAULT 0,
  UNIQUE(user_id, month)
);

-- Indexes
CREATE INDEX idx_jd_user ON job_descriptions(user_id);
CREATE INDEX idx_usage_user_month ON usage(user_id, month);
CREATE INDEX idx_users_clerk ON users(clerk_user_id);
```

### 4. Set Up Clerk

1. Create a Clerk application at [clerk.com](https://clerk.com)
2. Copy the publishable key and secret key to `.env.local`
3. Set up a webhook endpoint pointing to `/api/webhooks/clerk`
4. Subscribe to the `user.created` event

### 5. Set Up Stripe

1. Create two products in Stripe Dashboard:
   - **Pro** — $49/month recurring
   - **Team** — $99/month recurring
2. Copy the price IDs to `STRIPE_PRO_PRICE_ID` and `STRIPE_TEAM_PRICE_ID`
3. Set up a webhook endpoint pointing to `/api/webhooks/stripe`
4. Subscribe to: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

### 6. Get Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Create an API key
3. Copy it to `GEMINI_API_KEY` in `.env.local`

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
roleready/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate-jd/       # AI generation endpoint
│   │   │   ├── save-jd/           # Save JD to Supabase
│   │   │   ├── get-jds/           # Fetch user's JDs
│   │   │   ├── get-usage/         # Usage stats
│   │   │   ├── delete-jd/         # Delete a JD
│   │   │   ├── create-checkout-session/  # Stripe checkout
│   │   │   └── webhooks/
│   │   │       ├── clerk/         # Clerk user sync
│   │   │       └── stripe/        # Stripe subscription sync
│   │   ├── blog/                  # Blog pages
│   │   ├── dashboard/             # User dashboard
│   │   ├── generate/              # JD generator form
│   │   ├── output/                # Generated JD output
│   │   ├── pricing/               # Pricing page
│   │   ├── sign-in/               # Clerk sign-in
│   │   ├── sign-up/               # Clerk sign-up
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Landing page
│   │   └── globals.css            # Global styles
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── SpinnerButton.tsx
│   │   ├── TagInput.tsx
│   │   └── UpgradeModal.tsx
│   ├── lib/
│   │   ├── supabase.ts            # Supabase client
│   │   └── types.ts               # Shared types
│   └── middleware.ts               # Clerk auth middleware
├── .env.example
├── vercel.json
└── README.md
```

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Deploy!

## 📄 License

MIT

