# 🚀 MarketSathi AI

### AI-Powered Business, E-Commerce & Market Research Intelligence Platform

<p align="center">
  <a href="https://market-sathi-ai.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_LIVE_APP-Visit_Now-16A34A?style=for-the-badge" alt="Live App">
  </a>
  <img src="https://img.shields.io/badge/Hackathon-HackFlame_2.0-orange?style=for-the-badge" alt="HackFlame 2.0">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel" alt="Vercel">
</p>

---

## 🏆 Hackathon Participation

**MarketSathi AI** is developed as a hackathon project for **HackFlame 2.0**.

The project focuses on combining Artificial Intelligence, business intelligence, market research and e-commerce insights into one platform to help users make smarter and more informed business decisions.

---

## 🌐 Live Application

🚀 **Visit MarketSathi AI:**  
https://market-sathi-ai.vercel.app/

📂 **GitHub Repository:**  
https://github.com/subhadipchaulya123/MarketSathi-Ai

---

## 📖 About the Project

MarketSathi AI is an AI-powered business, e-commerce and market research intelligence platform designed to help entrepreneurs, business owners, students and researchers understand markets and make better decisions.

The platform brings multiple intelligent features together, including an AI assistant, business intelligence, e-commerce intelligence, market research and stock market intelligence.

By using modern web technologies and AI-powered capabilities, MarketSathi AI aims to simplify complex information and provide useful insights through a user-friendly interface.

### 🎯 Project Objectives

- Provide AI-powered assistance for business-related queries.
- Help users understand business opportunities and market trends.
- Support e-commerce research and product-related analysis.
- Simplify market research and information gathering.
- Provide stock market-related information and insights.
- Create a centralized platform for business intelligence.

---

## ✨ Key Features

### 🤖 1. AI Assistant
- AI-powered conversational assistant.
- Helps users with business-related questions.
- Provides information and guidance based on user queries.
- Supports intelligent responses through AI integration.

### 📊 2. Business Intelligence
- Business-related information and insights.
- Supports business planning and decision-making.
- Helps users explore business opportunities.
- AI-assisted business analysis.

### 🛒 3. E-Commerce Intelligence
- E-commerce-related research and insights.
- Helps users explore product and market information.
- Supports product-related analysis.
- Provides AI-powered assistance for e-commerce queries.

### 🔍 4. Market Research
- Market-related information gathering.
- Helps users explore market trends and opportunities.
- AI-assisted research support.
- Simplifies market research activities.

### 📈 5. Stock Market Intelligence
- Stock market-related information.
- Supports stock-related queries and analysis.
- Integrates external financial data providers.
- Helps users explore market information.

### 🔐 6. Authentication
- User authentication system.
- Secure login and session management.
- Google authentication support.
- Protected application areas.

### 📱 7. Dashboard
- Centralized user dashboard.
- Organized access to platform features.
- User-friendly navigation.
- Modern and responsive interface.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend Framework | Next.js 14 |
| UI Library | React 18 |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| ORM | Prisma ORM |
| Database | Neon PostgreSQL |
| Authentication | NextAuth.js |
| AI Integration | Google Gemini API |
| Financial Data | Alpha Vantage API |
| Market Data | Polygon / Massive API |
| Trading Data | Upstox API |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

## 📂 Project Structure

```text
MarketSathi-Ai/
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
│   │
│   ├── components/
│   ├── globals.css
│   └── layout.tsx
│
├── prisma/
│   └── schema.prisma
│
├── public/
├── backup/
│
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

Follow the instructions below to set up and run MarketSathi AI on your local machine.

## 📌 Prerequisites

Before installing the project, make sure you have the following tools installed:

| Software | Purpose |
|---|---|
| Node.js (LTS) | JavaScript runtime |
| npm | Package manager |
| Git | Version control |
| Visual Studio Code | Code editor |
| Internet Connection | Dependency installation and API access |

### Verify Installation

Open your terminal and run:

```bash
node -v
npm -v
git --version
```

If these commands display version numbers, the required tools are installed successfully.

---

## 🪟 Windows Setup

### Step 1: Install Required Software

Install the following software on your Windows computer:

- Node.js LTS
- Git for Windows
- Visual Studio Code

After installation, restart your terminal if necessary.

### Step 2: Open PowerShell

Open Windows PowerShell or the integrated terminal in Visual Studio Code.

### Step 3: Clone the Repository

```powershell
git clone https://github.com/subhadipchaulya123/MarketSathi-Ai.git
```

### Step 4: Navigate to the Project Folder

```powershell
cd MarketSathi-Ai
```

### Step 5: Install Dependencies

```powershell
npm.cmd install
```

### Step 6: Create Environment Configuration

Create a `.env.local` file in the project root directory.

```powershell
Copy-Item .env.example .env.local
```

Open the environment file:

```powershell
notepad .env.local
```

Add your required API keys and database credentials.

### Step 7: Generate Prisma Client

```powershell
npx.cmd prisma generate
```

### Step 8: Synchronize Database Schema

```powershell
npx.cmd prisma db push
```

### Step 9: Start Development Server

```powershell
npm.cmd run dev
```

### Step 10: Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

🎉 MarketSathi AI is now running locally on your Windows machine!

---

## 🍎 macOS Setup

### Step 1: Install Required Software

Install the following:

- Node.js LTS
- Git
- Visual Studio Code

You can verify the installation using Terminal.

### Step 2: Open Terminal

Open the macOS Terminal application.

### Step 3: Clone the Repository

```bash
git clone https://github.com/subhadipchaulya123/MarketSathi-Ai.git
```

### Step 4: Navigate to the Project Folder

```bash
cd MarketSathi-Ai
```

### Step 5: Install Dependencies

```bash
npm install
```

### Step 6: Create Environment Configuration

```bash
cp .env.example .env.local
```

Open the environment file:

```bash
open -e .env.local
```

Add your required API keys and database credentials.

### Step 7: Generate Prisma Client

```bash
npx prisma generate
```

### Step 8: Synchronize Database Schema

```bash
npx prisma db push
```

### Step 9: Start Development Server

```bash
npm run dev
```

### Step 10: Open the Application

Visit:

```text
http://localhost:3000
```

🎉 MarketSathi AI is now running on macOS!

---

## 🐧 Linux Setup

### Step 1: Install Required Software

Make sure Node.js LTS, npm, Git and Visual Studio Code are installed.

For Ubuntu or Debian-based distributions, Git can be installed using:

```bash
sudo apt update
sudo apt install git
```

Install Node.js LTS using your preferred Node.js installation method.

### Step 2: Open Terminal

Open your Linux terminal.

### Step 3: Clone the Repository

```bash
git clone https://github.com/subhadipchaulya123/MarketSathi-Ai.git
```

### Step 4: Navigate to the Project Folder

```bash
cd MarketSathi-Ai
```

### Step 5: Install Dependencies

```bash
npm install
```

### Step 6: Create Environment Configuration

```bash
cp .env.example .env.local
```

Open the environment file:

```bash
nano .env.local
```

Add your required API keys and database credentials.

Save the file and exit the editor.

### Step 7: Generate Prisma Client

```bash
npx prisma generate
```

### Step 8: Synchronize Database Schema

```bash
npx prisma db push
```

### Step 9: Start Development Server

```bash
npm run dev
```

### Step 10: Open the Application

Visit:

```text
http://localhost:3000
```

🎉 MarketSathi AI is now running on Linux!

---

## 🔑 Environment Configuration

Create a `.env.local` file in the root directory of the project.

You can use `.env.example` as a reference.

Add the following environment variables and provide your own credentials:

```env
# Application Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

# Database Configuration
DATABASE_URL=
DIRECT_URL=

# AI Provider Configuration
AI_PROVIDER=gemini
AI_API_KEY=
AI_MODEL=
AI_FALLBACK_MODEL=

# Financial Market APIs
ALPHA_VANTAGE_API_KEY=
POLYGON_API_KEY=
UPSTOX_ACCESS_TOKEN=
COINGECKO_API_KEY=

# Google Authentication
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### 📝 Environment Variable Description

| Variable | Description |
|---|---|
| NEXTAUTH_URL | Application base URL |
| NEXTAUTH_SECRET | Secret used for authentication |
| DATABASE_URL | PostgreSQL database connection URL |
| DIRECT_URL | Direct database connection URL |
| AI_PROVIDER | AI provider configuration |
| AI_API_KEY | AI provider API key |
| AI_MODEL | Primary AI model |
| AI_FALLBACK_MODEL | Fallback AI model |
| ALPHA_VANTAGE_API_KEY | Alpha Vantage API key |
| POLYGON_API_KEY | Polygon / Massive API key |
| UPSTOX_ACCESS_TOKEN | Upstox API access token |
| COINGECKO_API_KEY | CoinGecko API key |
| GOOGLE_CLIENT_ID | Google OAuth client ID |
| GOOGLE_CLIENT_SECRET | Google OAuth client secret |

⚠️ **Important:** Replace the blank values with your actual credentials. Do not upload `.env.local` or any private API keys to GitHub.

---

## 🗄️ Database Setup

MarketSathi AI uses Prisma ORM with PostgreSQL.

After configuring your database connection in `.env.local`, run the following commands:

### Generate Prisma Client

```bash
npx prisma generate
```

### Synchronize Database Schema

```bash
npx prisma db push
```

### Validate Prisma Schema

```bash
npx prisma validate
```

Make sure your PostgreSQL database is accessible before running the database commands.

---

## 🔌 API Endpoints

The application includes API routes for its main features.

| Endpoint | Method | Description |
|---|---|---|
| `/api/assistant` | API-defined | AI Assistant functionality |
| `/api/auth/[...nextauth]` | NextAuth | Authentication handling |
| `/api/business` | POST | Business intelligence |
| `/api/ecommerce` | POST | E-commerce intelligence |
| `/api/research` | API-defined | Market research functionality |
| `/api/stocks` | API-defined | Stock market intelligence |

---

## 🚀 Production Build

To create an optimized production build, run:

```bash
npm run build
```

After the build completes successfully, start the production server:

```bash
npm run start
```

The application will be available at:

```text
http://localhost:3000
```

---

## ☁️ Deployment

MarketSathi AI is deployed using Vercel.

### Deploy Using Vercel

1. Push your latest project changes to GitHub.
2. Open the Vercel dashboard.
3. Import the MarketSathi AI GitHub repository.
4. Configure the required environment variables.
5. Deploy the project.
6. Verify that the deployed application works correctly.

You can also deploy using the Vercel CLI after installing it and logging in:

```bash
npm install -g vercel
vercel login
vercel --prod
```

🌐 **Live Application:**  
https://market-sathi-ai.vercel.app/

---

## 🔒 Security Notice

- Never share your private API keys publicly.
- Never upload `.env.local` to GitHub.
- Keep database credentials secure.
- Use strong authentication secrets.
- Configure environment variables securely in Vercel.
- Do not expose private tokens in frontend code.
- Make sure `.gitignore` excludes sensitive configuration files.

---

## 🔮 Future Improvements

- More advanced AI-powered business recommendations.
- Improved market trend analysis.
- Additional e-commerce intelligence features.
- Enhanced stock market insights.
- More financial and market data integrations.
- Improved dashboard analytics.
- Better user experience and accessibility.
- Additional AI-powered research capabilities.

---

## 📜 License

This project is licensed under the MIT License.

See the `LICENSE` file for more information.

---

## 🤝 Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

Your support and feedback are appreciated!

**GitHub Repository:**  
https://github.com/subhadipchaulya123/MarketSathi-Ai

---

## 👥 Team Details

| Name | Role | Responsibilities |
|---|---|---|
| **Subhadip Chaulya** | 👑 Team Leader & Website Developer | Project leadership, website development, frontend and backend implementation, feature integration and overall technical coordination. |
| **Broti Adhikary** | 🔍 Research | Project research, information gathering, market research, feature research and collecting relevant insights for the platform. |
| **Sneha Khatua** | 🌐 Website Publishing & Git/GitHub Management | Website publishing, deployment coordination, repository management, version control and GitHub collaboration. |
| **Somashree Mondal** | 🎨 UI/UX Design, Testing & Documentation | User interface and user experience improvement, application testing, identifying issues, documentation and presentation support. |

<p align="center">
  Thank you to the HackFlame 2.0 organizers, mentors and everyone who supported our journey.<br>
  <b>🚀 MarketSathi AI — Smarter Insights. Better Decisions.</b><br>
  Made with ❤️ by Team MarketSathi AI
</p>
