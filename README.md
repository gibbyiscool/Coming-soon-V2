# TechBrew Lab - Coming Soon Page

A modern, full-stack "coming soon" landing page for TechBrew Lab coffee shop, built with React, TypeScript, and Express.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite + TailwindCSS 3
- **Full-Stack Ready**: Integrated Express server with API routes
- **Email Collection**: Mailjet integration for collecting launch notifications
- **Responsive Design**: Mobile-first design with dark mode support
- **Legal Pages**: Privacy Policy and Terms of Service included
- **Type-Safe**: Full TypeScript support across client and server
- **Production Ready**: Optimized build with multiple deployment options

## 📋 Prerequisites

- Node.js 18+ (or Node.js 22 recommended)
- pnpm 8+ (preferred package manager)
- Mailjet account (for email signup functionality)

## 🛠️ Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/gibbyiscool/Coming-soon-V2.git
   cd Coming-soon-V2
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Mailjet credentials:
   ```env
   MAILJET_API_KEY=your_mailjet_api_key_here
   MAILJET_API_SECRET=your_mailjet_api_secret_here
   MAILJET_LIST_ID=your_mailjet_list_id_here
   PING_MESSAGE=ping
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```
   
   The app will be available at http://localhost:8080

## 📦 Build & Deploy

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Deploy to Netlify/Vercel
The project is configured for easy deployment to Netlify or Vercel:

**Netlify**: Use the included `netlify.toml` configuration
**Vercel**: Works out of the box with the Vercel CLI

⚠️ **Important**: Remember to set environment variables in your hosting platform:
- `MAILJET_API_KEY`
- `MAILJET_API_SECRET`
- `MAILJET_LIST_ID`

## 🏗️ Project Structure

```
client/              # React frontend
├── pages/           # Route components
├── components/      # Reusable UI components
└── global.css       # Global styles & Tailwind config

server/              # Express backend
├── routes/          # API route handlers
└── index.ts         # Server configuration

shared/              # Shared types between client & server
└── api.ts           # API interface definitions
```

## 🧪 Testing

```bash
pnpm test
```

## 📝 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm build:client` - Build client only
- `pnpm build:server` - Build server only
- `pnpm start` - Start production server
- `pnpm test` - Run tests
- `pnpm typecheck` - Run TypeScript type checking
- `pnpm format.fix` - Format code with Prettier

## 🎨 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, TailwindCSS 3
- **Backend**: Express, Node.js
- **UI Components**: Radix UI, Lucide React icons
- **Validation**: Zod
- **Email Service**: Mailjet
- **Styling**: TailwindCSS 3 with custom theming
- **Package Manager**: pnpm

## 🔒 Security

This repository has been audited for security. See [SECURITY_AUDIT.md](./SECURITY_AUDIT.md) for details.

Key security practices:
- No hardcoded API keys or secrets
- Environment variables for all sensitive data
- Input validation on all API endpoints
- Proper error handling to prevent information leakage

## 📄 Pages

- **/** - Main landing page with email signup
- **/privacy** - Privacy Policy
- **/terms** - Terms of Service
- **/links** - Social media and contact links
- **/investor** - Investor portal information

## 🤝 Contributing

This is a commercial project for TechBrew Lab. If you'd like to contribute or report issues, please contact the repository owner.

## 📧 Contact

- **Privacy Inquiries**: privacy@techbrewlab.com
- **Legal Inquiries**: legal@techbrewlab.com

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ and ☕ by the TechBrew Lab team
