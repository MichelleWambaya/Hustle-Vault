# Hustle-Vault

> A mobile-first RegTech SaaS for the Kenyan Gig Economy — helping solopreneurs manage tax and SHIF compliance.

![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black?style=flat-square&logo=vercel)
![React](https://img.shields.io/badge/React-18.3-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.3-purple?style=flat-square&logo=vite)

## 🎯 Overview

Hustle-Vault is a comprehensive tax compliance tool designed specifically for Kenyan gig workers and solopreneurs. It helps users categorize M-Pesa transactions, calculate safe-to-spend amounts after tax deductions, track expenses, and manage tax savings through a secure vault system.

## ✨ Features

### 1. Smart Inbox Dashboard
- **Uncategorized Transaction Management**: View and categorize M-Pesa SMS transactions
- **Swipe Actions**: Swipe left to mark as "Personal", swipe right to mark as "Business Income"
- **Automatic Tax Rules**: System handles tax categorization automatically

### 2. Safe-to-Spend Calculator
- **Real-time Calculation**: Shows gross balance minus estimated deductions:
  - 30% Estimated Income Tax (2026 graduated bands: 10% to 35%)
  - 2.75% SHIF (Social Health Insurance Fund)
  - 1.5% Housing Levy
- **Visual Trends**: Income vs. tax trends using Recharts
- **2026 Tax Compliance**: Includes accurate Kenyan individual tax bands

### 3. eTIMS Expense Tracker
- **Receipt Upload**: Camera-upload component for scanning receipts (UI ready)
- **Compliance Badges**: 
  - 🟢 Green badge for expenses with KRA PIN
  - 🟡 Amber badge for informal expenses

### 4. M-Pesa STK Push Integration
- **Tax Vault**: Move tax money into a locked vault via M-Pesa STK Push
- **Secure Savings**: Pre-agreed tax money moved separately from main float
- **Ready for Integration**: UI stub ready to wire into existing `useMpesa` logic

### 5. Cross-Device UI
- **Mobile-First Design**: Optimized for phones (max-width: 430px)
- **Responsive**: Scales beautifully on tablets and desktops
- **Bottom Navigation**: Easy access to Overview, Transactions, Tax Vault, and Profile

## 🛠️ Tech Stack

- **Framework**: React 18.3 + TypeScript
- **Build Tool**: Vite 7.3
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Custom components with Shadcn-style patterns
- **Charts**: Recharts 2.12
- **Icons**: Lucide React 0.475
- **Routing**: React Router DOM 7.11
- **Font**: Century Gothic / Century

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MichelleWambaya/Hustle-Vault.git
   cd Hustle-Vault
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload on file changes

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment (Vercel)

Hustle-Vault is configured for seamless deployment on Vercel.

### Automatic Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will auto-detect Vite and deploy

### Environment Variables

For Vercel testing/preview deployments, you can bypass authentication:

- **`VITE_DISABLE_AUTH`**: Set to `true` to bypass auth checks and allow direct dashboard access

To set this in Vercel:
1. Go to Project Settings → Environment Variables
2. Add `VITE_DISABLE_AUTH` with value `true`
3. Redeploy

### Manual Deployment

```bash
npm run build
vercel --prod
```

## 📁 Project Structure

```
Hustle-Vault/
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── SafeSpendHero.tsx      # Safe-to-spend calculator hero
│   │   ├── transactions/
│   │   │   └── TransactionSwipe.tsx   # Smart inbox transaction list
│   │   └── ProtectedRoute.tsx         # Auth route guard
│   ├── lib/
│   │   └── kenyaTax2026.ts            # 2026 Kenyan tax calculation logic
│   ├── pages/
│   │   ├── Dashboard.tsx               # Main dashboard (protected)
│   │   ├── Login.tsx                   # Login page
│   │   └── Signup.tsx                  # Signup page
│   ├── App.tsx                         # Root component with routing
│   ├── main.tsx                        # Entry point
│   └── style.css                       # Global styles + Tailwind
├── public/                             # Static assets
├── index.html                          # HTML template
├── tailwind.config.js                  # Tailwind configuration
├── tsconfig.json                       # TypeScript configuration
├── vite.config.mts                     # Vite configuration
├── vercel.json                         # Vercel deployment config
└── package.json                        # Dependencies & scripts
```

## 🎨 Design System

### Colors

- **Primary (Deep Indigo)**: `#3730A3` — Used for primary actions and branding
- **Income (Safaricom Green)**: `#16A34A` — Used for income-related metrics
- **Background**: Dark slate (`#020617`) with gradient overlay

### Typography

- **Font Family**: Century Gothic, Century, system fonts
- **Mobile-First**: Responsive breakpoints for phone (430px), tablet (768px), desktop (1024px+)

## 🔐 Authentication

The app includes authentication pages (`/login` and `/signup`) with:

- **M-Pesa Phone Number** authentication
- **PIN-based** login
- **Protected Routes** for dashboard access
- **Demo Mode** for testing (set `VITE_DISABLE_AUTH=true`)

## 📊 Tax Calculation

The app implements Kenya's 2026 individual income tax bands:

- **10%**: First KES 288,000 annually
- **25%**: KES 288,001 - KES 388,000
- **30%**: KES 388,001 - KES 6,000,000
- **32.5%**: KES 6,000,001 - KES 8,000,000
- **35%**: Above KES 8,000,000

Plus:
- **SHIF**: 2.75% of gross income
- **Housing Levy**: 1.5% of gross income

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint configured for React hooks and best practices
- Tailwind CSS for styling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is private and proprietary.

## 👤 Author

**Michelle Wambaya**

- GitHub: [@MichelleWambaya](https://github.com/MichelleWambaya)

## 🙏 Acknowledgments

- Built for the Kenyan gig economy
- Designed with mobile-first principles
- Optimized for M-Pesa integration

---

**Made with ❤️ for Kenyan solopreneurs**

