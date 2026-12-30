# 🚀 MarketSathi AI

### AI-Powered Business, E-Commerce & Market Research Intelligence Platform

---

\<p align="center">
&#x20; \<a href="[https://market-sathi-ai.vercel.app/](https://market-sathi-ai.vercel.app/)">
&#x20;   \<img src="[https://img.shields.io/badge/🌐\_LIVE_APP-Visit_Now-16A34A?style=for-the-badge](https://img.shields.io/badge/🌐_LIVE_APP-Visit_Now-16A34A?style=for-the-badge)" alt="Live Application"/>
&#x20; \</a>
&#x20; \<img src="[https://img.shields.io/badge/Hackathon-HackFlame_2.0-orange?style=for-the-badge](https://img.shields.io/badge/Hackathon-HackFlame_2.0-orange?style=for-the-badge)" alt="HackFlame 2.0"/>
&#x20; \<img src="[https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge\&logo=next.js)" alt="Next.js"/>
&#x20; \<img src="[https://img.shields.io/badge/TypeScript-Enabled-3178C6?style=for-the-badge&logo=typescript](https://img.shields.io/badge/TypeScript-Enabled-3178C6?style=for-the-badge\&logo=typescript)" alt="TypeScript"/>
&#x20; \<img src="[https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel](https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge\&logo=vercel)" alt="Vercel"/>
\</p>

---

## 🏆 Hackathon Participation

**MarketSathi AI is developed as a hackathon project for HackFlame 2.0.**

Our team aims to combine Artificial Intelligence, business intelligence, e-commerce research and financial market information into one intelligent platform.

Through this project, we aim to demonstrate how AI-powered technologies can simplify market research, support entrepreneurs and help users explore business opportunities.

---

## 🌐 Live Application

### 🔗 [Visit MarketSathi AI](https://market-sathi-ai.vercel.app/)

Explore the live application and experience AI-powered business and market intelligence.

---

## 💡 About the Project

**MarketSathi AI** is an intelligent web-based platform designed to assist entrepreneurs, business owners, e-commerce sellers, researchers and market enthusiasts.

It brings multiple intelligent services together in one platform, including:

- AI Assistant
- Business Intelligence
- E-Commerce Intelligence
- Market Research
- Stock Market Intelligence

The platform uses AI-powered generation and external market data integrations to help users explore business ideas, understand market trends, research products and obtain useful insights.

Our goal is to make complex business and market information easier to explore through a centralized, user-friendly platform.

---

## ✨ Key Features

### 🤖 1. AI Assistant

- AI-powered conversational assistance.
- Contextual business and market-related responses.
- Helps users explore ideas and research questions.

### 💼 2. Business Intelligence

- Business idea exploration.
- Business planning assistance.
- Competitor analysis.
- Pricing strategy insights.
- Marketing strategy recommendations.

### 🛒 3. E-Commerce Intelligence

- Trending product research.
- Product demand analysis.
- Competitor pricing insights.
- Product research assistance.
- Market opportunity exploration.

### 📊 4. Market Research

- AI-assisted product research.
- Market opportunity analysis.
- Target customer exploration.
- Business and product research insights.

### 📈 5. Stock Market Intelligence

- Stock market information.
- Stock quote exploration.
- Financial market data integration.
- Market research support.

### 🔐 6. Authentication

- NextAuth.js integration.
- Authentication configuration.
- Database integration.

### 📋 7. Dashboard

- Centralized application dashboard.
- Organized navigation.
- Access to different intelligence modules.

---

## 🛠️ Technology Stack

| Technology            | Purpose                           |
| --------------------- | --------------------------------- |
| Next.js 14            | Full-stack web framework          |
| React 18              | User interface                    |
| TypeScript            | Type-safe development             |
| Tailwind CSS          | Responsive UI styling             |
| Prisma ORM            | Database management               |
| Neon PostgreSQL       | Cloud database                    |
| NextAuth.js           | Authentication                    |
| Google Gemini API     | AI-powered generation             |
| Alpha Vantage API     | Financial market data             |
| Polygon / Massive API | Market data integration           |
| Upstox API            | Market data integration           |
| Vercel                | Deployment and hosting            |
| Git & GitHub          | Version control and collaboration |

---

## 🏗️ Project Structure

```text
MarketSathi-AI/
│
├── app/
│   ├── api/
│   │   ├── assistant/
│   │   ├── auth/
│   │   ├── business/
│   │   ├── ecommerce/
│   │   ├── research/
│   │   └── stocks/
│   │
│   ├── admin/
│   ├── assistant/
│   ├── auth/
│   ├── business/
│   ├── dashboard/
│   ├── ecommerce/
│   ├── research/
│   ├── stocks/
│   ├── components/
│   ├── globals.css
│   └── layout.tsx
│
├── prisma/
│   └── schema.prisma
│
├── public/
├── backup/
├── .env.example
├── .gitignore
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── LICENSE
└── README.md
```

---

# ⚙️ Installation & Setup

MarketSathi AI supports development on Windows, macOS and Linux.

## 📋 Prerequisites

Install the following:

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code (recommended)

Verify installation:

```bash
node --version
npm --version
git --version
```

## 🪟 Windows Setup

**Terminal:** Windows PowerShell

```powershell
# Clone the repository
git clone YOUR_GITHUB_REPOSITORY_URL

# Enter the project directory
cd "MarketSathi-AI"

# Install dependencies
npm.cmd install

# Create environment file
New-Item -ItemType File -Force .env.local

# Open environment file
notepad .env.local

# Generate Prisma Client
npx.cmd prisma generate

# Synchronize database schema
npx.cmd prisma db push

# Start development server
npm.cmd run dev
```

Open `http://localhost:3000` in your browser.

**Production build:**

```powershell
npm.cmd run build
npm.cmd run start
```

**Deploy to Vercel:**

```powershell
npx.cmd vercel --prod
```

## 🍎 macOS Setup

**Terminal:** macOS Terminal

```bash
# Clone repository
git clone YOUR_GITHUB_REPOSITORY_URL

# Enter project directory
cd "MarketSathi-AI"

# Install dependencies
npm install

# Create environment file
touch .env.local

# Open environment file
open -e .env.local

# Generate Prisma Client
npx prisma generate

# Synchronize database schema
npx prisma db push

# Start development server
npm run dev
```

Open `http://localhost:3000` in your browser.

**Production build:**

```bash
npm run build
npm run start
```

**Deploy to Vercel:**

```bash
npx vercel --prod
```

## 🐧 Linux Setup

**Terminal:** Linux Terminal

```bash
# Clone repository
git clone YOUR_GITHUB_REPOSITORY_URL

# Enter project directory
cd "MarketSathi-AI"

# Install dependencies
npm install

# Create environment file
touch .env.local

# Edit environment file
nano .env.local

# Generate Prisma Client
npx prisma generate

# Synchronize database schema
npx prisma db push

# Start development server
npm run dev
```

Open `http://localhost:3000` in your browser.

**Production build:**

```bash
npm run build
npm run start
```

**Deploy to Vercel:**

```bash
npx vercel --prod
```

---

## 🔑 Environment Configuration

Create `.env.local` in the root directory and configure your credentials.

```env
# Application
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

# Database
DATABASE_URL=
DIRECT_URL=

# AI Configuration
AI_PROVIDER=gemini
AI_API_KEY=
AI_MODEL=
AI_FALLBACK_MODEL=

# Market Data APIs
ALPHA_VANTAGE_API_KEY=
POLYGON_API_KEY=
UPSTOX_ACCESS_TOKEN=

# Optional
COINGECKO_API_KEY=

# Google Authentication
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

**Security Notice:**

- Never upload `.env.local` to GitHub.
- Never expose API keys, passwords or access tokens.
- Configure production credentials through Vercel Environment Variables.
- Keep `.env.example` free of actual credentials.

---

## 🗄️ Database Setup

MarketSathi AI uses Prisma ORM and PostgreSQL.

```bash
# Generate Prisma Client
npx prisma generate

# Synchronize schema
npx prisma db push

# Validate schema
npx prisma validate
```

---

## 🔌 API Endpoints

| Endpoint                  | Method      | Purpose                   |
| ------------------------- | ----------- | ------------------------- |
| `/api/assistant`          | API-defined | AI Assistant              |
| `/api/auth/[...nextauth]` | NextAuth    | Authentication            |
| `/api/business`           | POST        | Business Intelligence     |
| `/api/ecommerce`          | POST        | E-Commerce Intelligence   |
| `/api/research`           | API-defined | Market Research           |
| `/api/stocks`             | API-defined | Stock Market Intelligence |

---

## 🎯 Project Objectives

- Make business intelligence more accessible.
- Simplify product and market research.
- Help entrepreneurs explore business opportunities.
- Support e-commerce product research.
- Provide convenient access to financial market information.
- Demonstrate practical applications of Artificial Intelligence.

---

## 🚀 Future Improvements

- 📊 Advanced market analytics and visualizations.
- 🧠 More intelligent AI-powered recommendations.
- 🛍️ Enhanced e-commerce competitor tracking.
- 📱 Improved mobile experience.
- 🌍 Additional market and regional coverage.
- 📑 Exportable research reports.
- 🔔 Personalized market alerts.

---

## 🔒 Open Source License

This project is licensed under the **MIT License**.

You are free to use, modify and distribute the software under the terms of the license.

See the `LICENSE` file for details.

---

# 👥 Meet Our Team

### HackFlame 2.0 — Project Team

We are a team of four members working together to develop MarketSathi AI through research, development, collaboration and innovation.

| Team Member          | Role                                          | Responsibilities                                                                                                                      |
| -------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Subhadip Chaulya** | 👑 Team Leader & Website Developer            | Project leadership, website development, frontend and backend implementation, feature integration and overall technical coordination. |
| **Broti Adhikary**   | 🔍 Research                                   | Project research, information gathering, market research, feature research and collecting relevant insights for the platform.         |
| **Sneha Khatua**     | 🌐 Website Publishing & Git/GitHub Management | Website publishing, deployment coordination, repository management, version control and GitHub collaboration.                         |
| **Somashree Mondal** | 🎨 UI/UX Design, Testing & Documentation      | User interface and user experience improvement, application testing, identifying issues, documentation and presentation support.      |

### 🤝 Teamwork & Collaboration

Every member contributes to the development process through their respective responsibilities.

Our collaboration combines technical development, research, design, testing and deployment to create a useful and accessible AI-powered platform.

---

## ⭐ Support Our Project

If you find MarketSathi AI interesting:

- ⭐ Star our GitHub repository.
- 🐛 Report bugs and issues.
- 💡 Suggest new features.
- 🤝 Contribute to improvements.

Your feedback and support motivate us to improve the project.

---

\<p align="center">

### 🏆 Developed for HackFlame 2.0

**🚀 MarketSathi AI — Smarter Insights. Better Decisions.**

🌐 \<a href="[https://market-sathi-ai.vercel.app/](https://market-sathi-ai.vercel.app/)">Visit Live Application\</a>

**Made with ❤️ by Team MarketSathi AI**

\</p>
