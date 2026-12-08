# Professional Gambling — Quantitative Trading Academy & Paper Terminal

A full-stack local web application for mastering quantitative trading from first principles:
- **Complete Curriculum (3 Pillars, 14 Deep Modules)**: Mathematical Prerequisites, Quantitative Finance, and Quantitative Computing & Engineering — with KaTeX math notation, derivations, intuition, worked examples, and embedded interactive math labs.
- **Quiz Studio + AI Worked-Solution Image Grader**: Rapid concept/calculation drills plus a free-response worked-answer grader where you upload, drop, or paste (`Ctrl+V`) photos of handwritten derivations and have a Vision AI (Gemini, OpenAI, Anthropic, or local Ollama) grade them step-by-step against a rubric.
- **Quantitative Papertrade Simulator**: Multi-asset correlated stochastic market engine (GBM, Jump Diffusion, Ornstein-Uhlenbeck, cointegrated pairs, regime shifts), candlestick charts with indicators, synthetic L2 Limit Order Book, Pairs/Stat-Arb Spread Lab, manual long/short order execution with realistic slippage, institutional performance tearsheet, and an in-browser JS Algo Strategy Sandbox + Backtester.

## Quick Start

```bash
cd professional-gambling
npm start
```

Then open **http://127.0.0.1:3847** in your browser.

## Setting Up AI Image Grading

You can configure your preferred Vision AI provider in two ways:
1. **In-App Settings**: Click **AI Grader Settings** in the top navigation bar and choose **Gemini**, **OpenAI**, **Anthropic**, or **Ollama (Local)**, then enter your API key (stored in your browser's `localStorage`).
2. **Environment File**: Copy `.env.example` to `.env` and add `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `ANTHROPIC_API_KEY`, then restart `npm start`.

Without an API key, you can still use **Demo Mode** to test image upload and check your work against the built-in official solutions and rubrics.
