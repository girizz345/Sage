# SAGE

A personal productivity HUD — tasks, finance, goals, and smart home control in a single dark-themed dashboard.

## Features

- **Tasks** — create, prioritize, and track tasks with due dates and urgency flags; morning briefing summary
- **Finance** — expense and income tracking with a calendar view
- **Goals** — long-term goal tracking linked to tasks
- **Home** — smart home device control via the Tuya Cloud API
- **AI Assistant** — supports Claude (Anthropic), Gemini, GPT (OpenAI), and Groq; auto-selects based on configured keys
- **Calendar** — shared calendar workspace across Tasks, Finance, and Goals tabs
- **Google Sign-In** — optional Google account integration

## Getting Started

**Prerequisites:** Node.js (no npm install needed — zero dependencies)

```bash
node server.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

All settings are stored in `localStorage` — nothing is sent to any server except the APIs you configure. Open the **Settings** tab in the app to enter your keys:

| Setting | Purpose |
|---|---|
| OpenAI API Key | GPT-powered AI assistant |
| Anthropic API Key | Claude-powered AI assistant |
| Gemini API Key | Gemini-powered AI assistant |
| Groq API Key | Groq-powered AI assistant |
| Preferred AI | Force a specific provider or leave on `auto` |
| Google Client ID | Google Sign-In |
| Tuya Access ID / Secret / Endpoint | Smart home device control |

## Stack

- Vanilla JS, HTML, CSS — no framework, no build step
- Node.js HTTP server (serves static files + proxies Tuya API calls to work around CORS)
- All data persisted in `localStorage`
