# MarketSathi AI 🚀

**Your Smartest Companion for Every Market**

Premium, 100% FREE AI-powered market intelligence platform combining stock market analysis, business intelligence, e-commerce research, and AI-driven insights—all in one place.

## ✨ Features

### 🏠 Core Modules

1. **AI Market Assistant** — Multilingual conversational AI (English, हिन्दी, বাংলা)
2. **Stock Market Intelligence** — NIFTY 50, SENSEX, global indices, technical/fundamental analysis, AI forecasting
3. **Business Intelligence** — AI business plan generator, competitor analysis, pricing strategies
4. **E-Commerce Intelligence** — Trending product discovery, demand analysis, competitor pricing
5. **AI Research Lab** — Generate market reports, compare companies, export as PDF
6. **Smart Dashboard** — Personalized market overview, watchlists, recommendations
7. **User Features** — Google OAuth + email login, profiles, saved reports, chat history
8. **Admin Panel** — User management, analytics, API config monitoring

### 🎨 Design
- **Dark/Light theme** switching
- **Glassmorphism** UI with blur effects
- **Electric blue (#00D4FF) + purple (#7B2CBF)** gradient theme
- **Responsive** desktop, tablet, mobile
- **Smooth animations** with Framer Motion

### 🌍 Languages
- English (default)
- हिन्दी (Hindi)
- বাংলা (Bengali)
- Expandable architecture for more languages

### 💰 Pricing
**100% FREE forever**. No subscriptions, payment gateways, premium tiers, or hidden charges.

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
cd "c:\Users\Subha\Downloads\MarketSathi Ai"

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate
```

### 2. Configure Environment Variables

Copy `.env.local` and fill in your API keys:

```bash
cp .env.local .env

# Edit .env with your keys:
# - AI_API_KEY: Get free Gemini key at https://ai.google.dev
# - ALPHA_VANTAGE_API_KEY: Get free key at https://alphavantage.co
# - DATABASE_URL: PostgreSQL connection (optional for MVP)
# - GOOGLE_CLIENT_ID/SECRET: OAuth setup (optional)
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
MarketSathi Ai/
├── app/
│   ├── components/
│   │   ├── navbar.tsx           # Main navigation
│   │   ├── hero.tsx             # Landing hero section
│   │   ├── features.tsx         # Feature cards
│   │   ├── pricing.tsx          # Pricing card
│   │   ├── footer.tsx           # Footer
│   │   ├── ai-chat-widget.tsx   # Floating AI chat
│   │   └── app-layout.tsx       # App sidebar layout
│   ├── api/
│   │   ├── assistant/           # AI chat endpoint
│   │   ├── stocks/              # Stock data endpoint (Alpha Vantage)
│   │   ├── business/            # Business intelligence AI
│   │   ├── ecommerce/           # E-commerce research AI
│   │   ├── research/            # Report generation
│   │   └── auth/[...nextauth]/  # NextAuth OAuth
│   ├── dashboard/page.tsx       # Smart Dashboard
│   ├── stocks/page.tsx          # Stock Market Intelligence
│   ├── business/page.tsx        # Business Intelligence
│   ├── ecommerce/page.tsx       # E-Commerce Intelligence
│   ├── research/page.tsx        # AI Research Lab
│   ├── assistant/page.tsx       # AI Assistant (multilingual)
│   ├── admin/page.tsx           # Admin Panel
│   ├── auth/signin/page.tsx     # Sign In page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Global styles
├── prisma/
│   └── schema.prisma            # Database schema (NextAuth + app models)
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind config (glassmorphism, gradients)
├── next.config.js               # Next.js config
├── .env.example                 # Env template
├── .env.local                   # Env vars (create after copy)
└── README.md                    # This file
```

---

## 🔑 API Keys & Configuration

### Essential APIs (Free Tier Available)

| Service | URL | Use Case | Free Tier |
|---------|-----|----------|-----------|
| **Google Gemini** | https://ai.google.dev | AI Assistant, Reports, Business Intelligence | Yes, 60 req/min |
| **Alpha Vantage** | https://alphavantage.co | Live Stock Data | Yes, 25 calls/day |
| **Google OAuth** | https://console.developers.google.com | Google Sign-In | Yes |
| **PostgreSQL** | Supabase / Neon / Railway | Database (optional MVP) | Yes |

### Environment Variables

```env
# .env or .env.local
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-string

# AI
AI_API_KEY=your-gemini-api-key
AI_MODEL=gemini-pro

# Stock Data
ALPHA_VANTAGE_API_KEY=your-alpha-vantage-key

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:pass@localhost:5432/marketsathi

# Google OAuth
GOOGLE_CLIENT_ID=your-id
GOOGLE_CLIENT_SECRET=your-secret
```

---

## 📝 Usage

### Landing Page (`/`)
- Animated hero with AI search interface
- Feature cards (6 core modules)
- Pricing (100% free)
- Call-to-action buttons

### Dashboard (`/dashboard`)
- Market overview (NIFTY 50, SENSEX, etc.)
- Quick access to all modules
- Personal watchlist
- AI insights recommendation

### Stock Market (`/stocks`)
- Search for stocks (NSE/BSE symbols)
- Live quotes via Alpha Vantage
- Technical & fundamental data
- Watchlist management

### Business Intelligence (`/business`)
- AI Business Plan Generator
- Competitor Analysis
- Industry Research
- Pricing Strategy
- Marketing Recommendations

### E-Commerce Intelligence (`/ecommerce`)
- Trending Product Discovery
- Demand Analysis
- Competitor Pricing
- Product Research

### AI Research Lab (`/research`)
- Generate market reports
- Multiple report types (Market, Company, Industry, etc.)
- Depth options (brief/standard/comprehensive)
- Export as PDF or TXT
- Save research projects

### AI Assistant (`/assistant`)
- Multilingual chat (English/हिन्दी/বাংলা)
- Market expertise
- Real-time conversations
- Chat history

### Admin Panel (`/admin`)
- User management
- API configuration monitoring
- System status
- Database setup guide

### Sign In (`/auth/signin`)
- Google OAuth login
- Email + password (demo: demo@marketsathi.ai / demo123)
- NextAuth integration

---

## 🛠 Development

### Available Scripts

```bash
# Dev server (hot reload)
npm run dev

# Production build
npm run build

# Production server
npm start

# Linting
npm run lint

# Prisma
npx prisma generate      # Generate client
npx prisma migrate dev   # Create migration
npx prisma studio       # Visual DB editor
```

### Database Setup (Optional)

1. Create PostgreSQL database:
   ```sql
   CREATE DATABASE marketsathi;
   ```

2. Update `DATABASE_URL` in `.env`:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/marketsathi?schema=public"
   ```

3. Run migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

4. Schema includes:
   - **NextAuth** models: Account, Session, User, VerificationToken
   - **App** models: ChatMessage, Watchlist, SavedReport, ResearchProject

---

## ⚠️ Important Notes

### Data Accuracy
- **Never fabricates** stock prices or financial statistics
- Uses real data from Alpha Vantage (requires API key)
- Clearly marks simulated/unavailable data
- Always includes disclaimers for investment-related content

### Security
- **API keys** stored in backend `.env` only (never client-side)
- **No secrets** in Git repo (.gitignore added)
- NextAuth with JWT for session security
- OAuth2 for Google authentication

### Limitations
- Alpha Vantage free tier: **25 calls/day** (configure for production)
- Gemini free tier: **60 requests/min** (adjust for scale)
- Real-time data requires backend proxy for CORS

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# NEXTAUTH_SECRET, AI_API_KEY, ALPHA_VANTAGE_API_KEY, etc.
```

### Railway / Render / Other Platforms

1. Set all `.env` variables in platform dashboard
2. Ensure `DATABASE_URL` for production Postgres
3. Update `NEXTAUTH_URL` to your domain
4. Deploy as standard Next.js app

---

## 📊 Tech Stack

- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS + custom glassmorphism
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Auth:** NextAuth.js + Google OAuth
- **Database:** PostgreSQL + Prisma ORM
- **Icons:** Lucide React
- **AI:** Google Gemini API
- **Stock Data:** Alpha Vantage API
- **PDF Export:** jsPDF + html-to-image

---

## 🎯 Roadmap

### Phase 1 ✅ (Current)
- Landing page & UI
- Core modules (6 pages)
- AI chat widget & assistant
- Authentication (Google + email)
- Admin panel

### Phase 2 🔄 (Next)
- PostgreSQL integration & user data persistence
- Watchlist saving & personalization
- Report history & download
- Advanced charts (Chart.js integration ready)
- Multilingual content

### Phase 3 📈 (Future)
- Mobile app (React Native)
- Real-time WebSocket updates
- Advanced portfolio management
- Risk analysis & alerts
- API for third-party integrations

---

## 📄 License

**Free for everyone.** No restrictions. Use for personal, educational, or commercial purposes.

---

## 💬 Support & Feedback

- **GitHub Issues:** Report bugs / suggest features
- **Email:** support@marketsathi.ai (placeholder)
- **Twitter:** @MarketSathiAI (placeholder)

---

## ⭐ Key Files to Review

- **Landing Page:** `app/page.tsx`, `app/components/`
- **API Routes:** `app/api/`
- **Admin Panel:** `app/admin/page.tsx`
- **Configuration:** `.env.local`, `tailwind.config.js`, `next.config.js`
- **Database:** `prisma/schema.prisma`

---

**Built with ❤️ for market intelligence. Free for all. No strings attached.**
