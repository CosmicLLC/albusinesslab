# AI Biz Lab — repo notes for Claude Code

This repo is the aibizlab.org website (React + Vite SPA in `artifacts/ai-business-lab`).

## Business context
- AI Biz Lab is a local, done-for-you service in northern Rhode Island.
- First offer: the "Never-Miss-a-Job System" for HVAC (then plumbing): missed-call text-back, review requests and replies, Google Business Profile cleanup, one-page monthly results report.
- Pricing: Core $397/mo (founding clients 1–5; $497 after), Plus $597/mo adds an AI receptionist. First 3 clients get a free 30-day pilot.
- Voice: plain, local, operator-to-owner. Avoid "AI" jargon on owner-facing pages.

## Current website priorities
1. Fix crawlability: the site currently renders an empty shell to non-JS crawlers. Pre-render or statically generate each route so the HTML contains real content, titles and meta descriptions.
2. Add one HVAC landing page: the offer, the 2-minute demo video, the free 30-day pilot, a booking link.
3. Time cap: 90 minutes per session. The website never blocks sales work.

## Agents
Project agents live in `.claude/agents/` (from msitarzewski/agency-agents, MIT). Use Frontend Developer for site work, SEO Specialist for crawlability/meta, and the sales and marketing agents for copy.
