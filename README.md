# Plastikoin Telegram Mini App

A Telegram Mini App built with Vite + React + TypeScript and [@twa-dev/sdk](https://github.com/twa-dev/SDK).

Displays the current Telegram user's id, first name, and username, with a button to expand the app to full height.

## Prerequisites

- Node.js 18+
- A [Telegram Bot](https://core.telegram.org/bots#botfather) (create one via @BotFather)

## Local Development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

> **Note:** Telegram user data is only available when the app is opened inside Telegram. Outside of Telegram you will see a placeholder message.

## Exposing via Tunnel (for Telegram testing)

Telegram requires an HTTPS URL. Use a tunnel to expose your local dev server.

### cloudflared

```bash
# Install: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/
cloudflared tunnel --url http://localhost:5173
```

### ngrok

```bash
# Install: https://ngrok.com/download
ngrok http 5173
```

After starting the tunnel, copy the HTTPS URL and set it as your bot's Mini App URL:

1. Open @BotFather in Telegram
2. `/mybots` → select your bot → **Bot Settings** → **Menu Button** → enter the tunnel URL
3. Open the bot in Telegram and tap the menu button to launch the Mini App

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository
3. Vercel auto-detects Vite — no configuration needed
4. After deploy, copy the production URL and set it as your bot's Mini App URL via @BotFather

Or deploy via CLI:

```bash
npm i -g vercel
vercel --prod
```

## Tech Stack

- [Vite](https://vite.dev/)
- [React](https://react.dev/) + TypeScript
- [@twa-dev/sdk](https://github.com/twa-dev/SDK)
