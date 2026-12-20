# PromptForge AI — Frontend

A modern, dark-mode AI SaaS frontend built with **React 18**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand**, **Recharts**, and **Axios**.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

## Connecting to Your Flask Backend

Update `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_USE_MOCK_API=false
```

All API requests are centralized in `src/services/api.ts`:
- `POST /prompts/generate`
- `POST /prompts/optimize`
- `POST /prompts/analyze`
- `GET /prompts`

## Project Structure

- `src/pages/` — Landing page, Dashboard, Prompt Generator, Optimizer, Analyzer, Library, Templates, History, Models, Settings
- `src/components/layout/` — Collapsible Sidebar, Topbar, AppLayout with Framer Motion route transitions
- `src/components/ui/` — SyntaxPromptViewer, ScoreRing, ToastContainer
- `src/services/` — Axios API client (`api.ts`) and separated mock dataset (`mockData.ts`)
- `src/store/` — Zustand state management (`usePromptStore.ts`)
