# Auto-Tweet Bot

Automated X (Twitter) posting bot that generates and posts motivational quotes using Groq AI.

## Features

- Posts 10 motivational quotes daily at random hours
- Uses GPT-OSS-120b model via Groq for humanized content
- Automatic retry logic for API resilience
- Scheduled via cron jobs

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```
GROQ_API_KEY=your_groq_api_key
X_API_KEY=your_x_api_key
X_API_SECRET=your_x_api_secret
X_ACCESS_TOKEN=your_x_access_token
X_ACCESS_SECRET=your_x_access_secret
```

3. Run locally:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
npm start
```

## Deployment

Designed to run on Render.com free tier.
