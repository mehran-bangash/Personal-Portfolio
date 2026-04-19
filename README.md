# Mehran Ali — Portfolio Website

> Built with Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Zustand

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env.local

# 3. Add your photo
# Place your photo at: public/images/mehran.jpg

# 4. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx        # Root layout + SEO metadata
│   ├── page.tsx          # Home page (all sections)
│   └── api/contact/      # Contact form API route
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # All page sections
│   └── ui/               # Reusable UI components
├── config/
│   └── site.ts           # ⭐ ALL your data lives here
├── hooks/                # useTypingEffect, useCountUp, useScrollSpy
├── store/                # Zustand UI state
├── styles/               # globals.css
├── types/                # TypeScript interfaces
└── utils/                # cn(), Framer Motion variants
```

---

## ✏️ How to Customize

### Update Your Data
All personal data is in one file — **`src/config/site.ts`**

- Change name, email, phone, location → `siteConfig`
- Add/edit projects → `projects` array
- Add/edit experience → `experiences` array
- Add/edit skills → `skillCategories` array
- Add/edit certifications → `certifications` array

### Replace Your Photo
Put your photo at `public/images/mehran.jpg`

### Update Resume
Put your resume PDF at `public/resume.pdf`

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for auto-deploy on push.

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | Framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| Lucide React | Icons |
| Syne Font | Display typography |
| JetBrains Mono | Code/mono typography |

---

## 📜 License
MIT — Mehran Ali © 2025
