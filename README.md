# Volterra Web

> Modern company website with AI-powered chat, interactive pricing calculator, and video compositions built with Next.js 16.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8)
![Remotion](https://img.shields.io/badge/Remotion-Video-purple)

## Architecture

```mermaid
graph TB
    User[User] -->|Browse| Pages[Next.js Pages]
    User -->|Chat| Widget[AI Chat Widget]
    Widget -->|Webhook| N8N[n8n Workflow]
    N8N -->|RAG| KB[(Knowledge Base)]

    Pages -->|Analytics| PH[PostHog]
    Pages -->|Forms| Email[Resend API]

    subgraph Components
        Calc[Price Calculator]
        Chat[Chat Widget]
        Video[Remotion Player]
        Nav[Navigation]
    end
```

## Key Features

- **AI chat widget** — Customer support chatbot powered by n8n webhook with RAG over company knowledge base
- **Price calculator** — Interactive comparison tool for EV charging installation packages
- **Video compositions** — Remotion-powered animated content with programmatic rendering
- **Voice agent** — ElevenLabs integration for conversational AI support
- **PostHog analytics** — User behavior tracking and event capture
- **Contact forms** — Email delivery via Resend API with validation
- **Dark/light mode** — Theme-aware design system with CSS custom properties

## Tech Stack

| Layer     | Technology                           |
| --------- | ------------------------------------ |
| Framework | Next.js 16 (App Router)              |
| UI        | React 19, Tailwind CSS 4, shadcn/ui  |
| Animation | Framer Motion, Remotion (video)      |
| AI Chat   | Vercel AI SDK, n8n webhooks          |
| Voice     | ElevenLabs React SDK                 |
| Analytics | PostHog (client + server)            |
| Map       | MapLibre GL JS (embedded portal map) |
| Testing   | Playwright E2E                       |

## Project Structure

```
src/
├── app/
│   ├── api/                    # API routes (chat, contact, newsletter)
│   ├── no/                     # Page routes
│   │   ├── page.tsx            # Homepage
│   │   ├── for-styret/         # Product pages
│   │   ├── om-oss/             # About
│   │   ├── kundeservice/       # FAQ
│   │   ├── pris-elbillader/    # Price calculator
│   │   └── kontaktskjema/      # Contact form
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Design tokens + global styles
├── components/
│   ├── chat/                   # AI chat widget
│   ├── sections/               # Page section components
│   ├── layout/                 # Header, Footer
│   └── ui/                     # shadcn/ui (Radix-based)
└── lib/
    ├── pricing-data.ts         # Calculator data
    └── utils.ts                # Utilities
remotion/
├── compositions/               # Video compositions
├── components/                 # Animated components
└── lib/                        # Colors, utilities
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment:

   ```bash
   cp .env.example .env.local
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

4. Open Remotion Studio (optional, for video editing):

   ```bash
   npm run remotion:studio
   ```

## Scripts

| Command                   | Purpose                    |
| ------------------------- | -------------------------- |
| `npm run dev`             | Start Next.js dev server   |
| `npm run build`           | Production build           |
| `npm run test:e2e`        | Run Playwright E2E tests   |
| `npm run remotion:studio` | Open Remotion video editor |
| `npm run remotion:render` | Render video compositions  |

## Key Design Decisions

- **App Router** — Next.js 16 App Router for streaming SSR and React Server Components
- **Tailwind CSS 4** — CSS-first configuration with custom properties for theme tokens
- **Remotion for video** — Programmatic video rendering using React components, no video editing tools needed
- **n8n for chat backend** — Decouples chat AI logic from the website, easy to iterate on prompts and RAG pipeline
- **PostHog over GA4** — Privacy-respecting analytics with full event control

## Built By

Adrian Marten — [GitHub](https://github.com/adrianmarten)
