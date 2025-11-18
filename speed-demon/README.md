# PolicyMe Coverage Calculator - Speed Demon

**Design Philosophy:** Maximum speed to confident decision (<90 sec)

**Live Demo:** https://speed-demon-h2ip0omdw-bingerphoenixs-projects.vercel.app

**Features:**
- 3-question flow with real-time calculation
- Visual coverage gauge
- Transparent calculation breakdown
- Mobile-optimized experience
- Zero friction to quote flow

**Tech Stack:** React 18, Tailwind CSS, Vite, Vercel

**Local Development:**
```bash
npm install
npm run dev
```

**Calculation Logic:**
- Income Replacement: 10X annual income
- Debt Coverage: User-specified mortgage/debts
- Education Fund: $90K if dependent children

**Target Metrics:**
- Time to complete: <90 seconds
- Completion rate: 95%+
- Conversion lift: +15-20% (projected)

## Components

- **CoverageCalculator**: Main application component
- **IncomeSlider**: Annual household income input ($30K-$300K)
- **DebtSelector**: Mortgage/debt selection with smart defaults
- **YearsSlider**: Years until children's independence (0-25)
- **ResultDisplay**: Real-time coverage amount with visual gauge
- **BreakdownModal**: Transparent calculation breakdown
- **CTAButton**: Prominent call-to-action for quote flow

## Design Highlights

- Single-screen experience (no multi-step forms)
- Real-time calculation updates
- PolicyMe brand colors and typography
- Mobile-first responsive design
- Smooth animations and transitions
- Clean, modern, spacious layout
