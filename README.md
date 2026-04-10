# WedBuddy 💍

**Nigeria's smartest wedding budget tool.** Plan your wedding with full confidence — know every number before you spend a single naira.

Built by **Jude Iria** ([judeiria.com](https://judeiria.com)) & **Rebecca Davies**.

---

## Features

- **Smart Budget Calculator** — full itemised budget by plan type and guest count, updates live
- **Edit Every Line Item** — toggle items on/off, edit prices to match real vendor quotes, add custom items
- **Savings Goal Planner** — monthly savings calculator synced to your budget total
- **Gift Registry with Product Links** — add a direct URL for each gift item so loved ones buy exactly what you want
- **Full Plan Comparison** — all 7 wedding plans side by side
- **Tradition-Aware** — covers Yoruba, Igbo, Hausa, Edo, Ijaw and more
- 7 wedding plans: Full White Wedding (100/150/200/250/300 guests), Trad + Court + Thanksgiving, Trad + Thanksgiving Only

---

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Syne](https://fonts.google.com/specimen/Syne) + [Outfit](https://fonts.google.com/specimen/Outfit) fonts via `next/font/google`

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**

No environment variables required. The app is fully static/client-side.

---

## Project Structure

```
wedbuddy/
├── app/
│   ├── globals.css       # Design tokens, animations, base styles
│   ├── layout.tsx        # Root layout + font loading
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Nav.tsx           # Navbar (transparent → frosted on scroll, mobile hamburger)
│   ├── Hero.tsx          # Full-viewport hero section
│   ├── Features.tsx      # 9-feature grid
│   ├── Calculator.tsx    # Interactive budget calculator
│   ├── SavingsPlanner.tsx# Monthly savings goal calculator
│   ├── CompareTable.tsx  # All-plans comparison table
│   ├── GiftRegistry.tsx  # Wedding gift registry with product links
│   ├── Founders.tsx      # Founder bios + disclaimers
│   ├── Footer.tsx        # 4-column footer with social links
│   └── ScrollReveal.tsx  # Intersection Observer reveal wrapper
└── lib/
    └── data.ts           # All budget data, types, formatters
```

---

## Colour Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Navy 900 | `#060C17` | Page background |
| Navy 800 | `#090F1C` | Card backgrounds |
| Navy 700 | `#0D1626` | Elevated surfaces |
| Gold 500 | `#E4B84D` | Primary accent |
| Gold 400 | `#F5CC6A` | Hover / shimmer |
| Gold 300 | `#FFDF8A` | Shimmer highlight |

---

## Disclaimer

All prices are estimates for planning purposes only. Actual costs vary by vendor, location, and season. Traditional wedding costs vary significantly across Nigerian cultures. Figures reflect approximate 2026 market rates.
