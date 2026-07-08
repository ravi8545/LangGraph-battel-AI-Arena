# ⚔️ LangGraph Battle AI Arena

A full-stack AI battle platform where **two AI models compete** to answer your question, and a **third AI model judges** the responses — all orchestrated using [LangGraph](https://langchain-ai.github.io/langgraph/).

![Battle AI Arena](Frontend/public/favicon.png)

---

## 🧠 What I Learned Building This Project

### 1. LangGraph — Stateful AI Workflows
- How to define a **StateGraph** with a typed schema using **Zod**
- Creating **nodes** (solution generation, judging) and wiring them with **edges** (`START → solution → judge → END`)
- Understanding the LangGraph execution model — how state flows through the graph

### 2. Multi-Model Orchestration
- Running **multiple LLM providers in parallel** (Mistral AI + Cohere) using `Promise.all()`
- Using **Google Gemini** as a structured-output judge via `createAgent` + `providerStrategy`
- Understanding that each provider has its own model ID format and API quirks

### 3. Structured Output from LLMs
- Using `createAgent()` with `providerStrategy()` to get **structured JSON** from an LLM (not plain text)
- Defining a **Zod schema** for the judge's response (scores + reasoning) so it's validated and type-safe
- This pattern: prompt → structured schema → validated JSON is powerful for production AI apps

### 4. Frontend Architecture & Component Design
- Splitting a monolithic React file into a **clean component-based folder structure**:
  ```
  src/
  ├── components/    → Sidebar, SolutionCard, JudgePanel, InputBar, etc.
  ├── services/      → API client (backend communication)
  └── utils/         → Markdown renderer utility
  ```
- Separating **state management** (App.jsx) from **presentation** (components)
- Building a custom **markdown-to-HTML renderer** with regex for displaying AI responses

### 5. Full-Stack Integration
- Connecting a **Vite + React** frontend to an **Express 5** backend
- Setting up **Vite dev proxy** to forward API requests to the backend (avoiding CORS in development)
- Handling the Express 5 + Node HTTP proxy header conflict (`Content-Length` vs `Transfer-Encoding`)
- Proper **error handling** — `try/catch` in async endpoints so API failures return clean JSON errors

### 6. API Design
- Building a `POST /battle` endpoint that accepts `{ problem }` and returns the full battle result
- Using **CORS middleware** for cross-origin requests
- Input validation — rejecting requests without a valid problem string

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Orchestration** | LangGraph (StateGraph) |
| **LLM Providers** | Mistral AI, Cohere, Google Gemini |
| **Backend** | Express 5, TypeScript, Node.js |
| **Frontend** | React 19, Vite, Vanilla CSS |
| **Validation** | Zod |
| **Structured Output** | LangChain `createAgent` + `providerStrategy` |

---

## 📁 Project Structure

```
LangGraph-Battel-AI-Arena/
├── Backend/
│   ├── server.ts                    → Entry point (port 3000)
│   └── src/
│       ├── app.ts                   → Express app, routes, CORS
│       ├── ai/
│       │   ├── graph.ai.ts          → LangGraph: StateGraph, nodes, edges
│       │   └── model.ai.ts          → LLM model configurations
│       └── config/
│           └── config.ts            → Environment variables
│
├── Frontend/
│   ├── index.html                   → HTML shell
│   ├── vite.config.js               → Vite config + dev proxy
│   └── src/
│       ├── main.jsx                 → React entry point
│       ├── App.jsx                  → Main app (state + layout)
│       ├── App.css                  → Full design system (Obsidian Rift)
│       ├── components/
│       │   ├── Sidebar/             → Navigation + chat history
│       │   ├── SolutionCard/        → AI response card
│       │   ├── JudgePanel/          → Judge verdict + scores
│       │   ├── InputBar/            → Chat input
│       │   ├── LoadingState/        → Loading spinner
│       │   └── EmptyState/          → Welcome screen
│       ├── services/
│       │   └── api.js               → Backend API client
│       └── utils/
│           └── renderMarkdown.js    → Markdown-to-HTML converter
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- API keys for: **Google Gemini**, **Mistral AI**, **Cohere**

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/ravi8545/LangGraph-battel-AI-Arena.git
   cd LangGraph-battel-AI-Arena
   ```

2. **Backend setup**
   ```bash
   cd Backend
   npm install
   cp .env.example .env    # Add your API keys
   npm run dev
   ```

3. **Frontend setup** (in a new terminal)
   ```bash
   cd Frontend
   npm install
   npm run dev
   ```

4. Open `http://localhost:5173` and ask a question!

### Environment Variables (Backend `.env`)
```env
GOOGLE_API_KEY=your_google_api_key
MISTRAL_API_KEY=your_mistral_api_key
COHERE_API_KEY=your_cohere_api_key
```

---

## ⚡ How It Works

```
User Question
     │
     ▼
┌─────────────┐
│  POST /battle │ ──→ Express Backend
└─────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│          LangGraph StateGraph         │
│                                       │
│  START ──→ solutionNode ──→ judgeNode ──→ END  │
│            │                │         │
│     ┌──────┴──────┐    Uses Gemini    │
│     │             │    (structured    │
│   Mistral      Cohere   output)      │
│  (Solution 1) (Solution 2)           │
└──────────────────────────────────────┘
     │
     ▼
Frontend renders: Solutions side-by-side + Judge verdict
```

---

## 📝 License

ISC
