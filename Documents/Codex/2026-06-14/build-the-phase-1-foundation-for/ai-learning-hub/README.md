# AI Learning Hub

Phase 1 frontend foundation for a modern SaaS-style learning platform built with Next.js 15, TypeScript, and Tailwind CSS.

## Included

- Landing page
- Login page
- Signup page
- Dashboard page
- Pricing page
- Responsive navigation
- Dark mode toggle
- Reusable UI components
- Clean App Router folder structure

## Not Included

- Gemini API integration
- Database
- Authentication logic
- Payments

## Getting Started

Install dependencies:

```bash
npm install
```

If you are applying the Gemini integration on an existing checkout, make sure the official SDK is installed:

```bash
npm install @google/genai
```

Update `.env.local` with your Google AI Studio key:

```bash
GEMINI_API_KEY="YOUR_GOOGLE_AI_STUDIO_KEY"
```

## Daily Message Limit

The chat API uses a local SQL-shaped usage repository in `src/lib/daily-message-usage.ts`.
It tracks usage by Clerk `userId` and UTC date with a fixed daily limit of 25 successful
Gemini responses. The included `dailyUsageSqlSchema` can be mapped to a real SQL database
later without changing the route gate shape.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
app/
  dashboard/
  login/
  pricing/
  signup/
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
  footer.tsx
  navbar.tsx
  theme-provider.tsx
  theme-toggle.tsx
lib/
  utils.ts
```
