# AeroEve — AI Travel Planner & Flight Price Radar

Built for the **eve Builder Challenge** using **eve** + **Next.js** (100% free stack, zero paid APIs required).

## What it does

- **Flight Price Radar (`search_flights` & `manage_price_watch`):** Compares real flight total cost (including checked baggage fees) against a 14-day price trend to detect steals vs. overpriced fares, and tracks watched routes in durable session state (`defineState`).
- **Dual Free Flight Provider:** Works out of the box with **zero API keys** (realistic multi-route radar + `-22%` price-drop simulation for live demos), and automatically switches to **Travelpayouts / Aviasales Live Data API** when `TRAVELPAYOUTS_API_TOKEN` is provided.
- **Specialist Subagent (`agent/subagents/itinerary_architect/`):** Delegates multi-day itinerary design to a dedicated subagent that clusters activities by walkable neighborhoods with local dining, transit tips, and rainy-day backups.
- **Deterministic Budget Auditor (`audit_trip_budget`):** Verifies flights, baggage, lodging, daily food/transit, activities, and a 10% buffer against your total budget.
- **Human-in-the-Loop Approval (`lock_flight_and_export`):** Pauses durably for your explicit approval before locking a flight and generating downloadable **`.ics` calendar** and **`.md` itinerary** files.
- **Autonomous Schedule (`agent/schedules/price_radar.ts`):** Runs periodic flight price sweeps compatible with the Vercel Free (Hobby) plan.

## Run locally

1. Copy `.env.example` to `.env` and add your free `OPENROUTER_API_KEY` from [OpenRouter](https://openrouter.ai/keys) (defaults to `openrouter/free`; you can override with `OPENROUTER_MODEL`).
2. Install and start:

```bash
bun install
bun run dev:web
```

Open `http://localhost:3000`.

To run the agent in eve's terminal UI:

```bash
bun run dev
```

## Optional Free Live Flights (Travelpayouts / Aviasales Data API)

Copy `.env.example` to `.env` and add a free token from [Travelpayouts](https://www.travelpayouts.com/) (`TRAVELPAYOUTS_API_TOKEN`, no credit card required). Without it, AeroEve runs in built-in Zero-Key Radar mode.

## Deploy on Vercel Free

```bash
bunx eve link
bunx eve deploy
```
