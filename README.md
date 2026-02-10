# X (Twitter) Trending Topics Dashboard

 Real-time trending topics from X (Twitter) API.

## How it works

1. GitHub Action runs every 5 minutes
2. Fetches trending topics from Twitter API v2
3. Ranks by tweet volume
4. Generates `index.html` with Tailwind CSS
5. Auto-deploys to GitHub Pages

## Tech Stack

- **Backend**: Node.js (fetch Twitter API)
- **Frontend**: HTML + Tailwind CSS
- **CI/CD**: GitHub Actions
- **Hosting**: GitHub Pages

## Setup API Access

To use real Twitter data:

1. Create a project at https://developer.twitter.com/
2. Get your Bearer Token
3. Add repository secret:
   - Go to repo Settings → Secrets and variables → Actions
   - Add new secret: `TWITTER_BEARER_TOKEN` = your token

## Local Development

```bash
npm install
npm run fetch   # Fetch trends (uses mock if no token)
npm run generate # Generate HTML
npm start       # Serve locally
```

## Deploy

Push to `main` → GitHub Pages auto-deploys.

---

Made with ❤️ by EmilIA