# Workflowy Year in Review

A "Spotify Wrapped" style year-in-review experience for Workflowy users. See your productivity stats beautifully visualized in an animated slideshow.

**Live demo:** [workflowy-year-in-review.pages.dev](https://workflowy-year-in-review.pages.dev)

## Features

- **Total nodes created** - See how much you wrote this year
- **Active days & streaks** - Track your consistency
- **Completed items** - Celebrate what you checked off
- **Most active day** - Find your peak productivity moments
- **Peak activity hours** - Discover your daily rhythm
- **Top areas of focus** - See where your thoughts lived
- **Monthly breakdown** - Visualize your year at a glance
- **Shareable cards** - Download stats as images to share

## How it works

1. Get your API key from [workflowy.com/api-key](https://workflowy.com/api-key)
2. Paste it into the app
3. Your data is fetched and stored locally in your browser (IndexedDB)
4. Statistics are computed client-side
5. Enjoy your personalized year in review

## Privacy

- Your API key and data never leave your browser (except for the initial fetch)
- All data is stored locally in IndexedDB
- No analytics or tracking
- The Cloudflare Function only proxies the initial API request to bypass CORS

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript (no build tools required)
- **Backend:** Cloudflare Pages Functions (TypeScript)
- **Storage:** IndexedDB for client-side data caching
- **Libraries:** html2canvas for shareable image generation

## Development

Run the development server:

```bash
wrangler pages dev .
```

This starts a local server at `http://localhost:8787` with the Cloudflare Functions proxy.

## Deployment

Deploy to Cloudflare Pages:

```bash
wrangler pages deploy . --project-name=workflowy-year-in-review
```

## Project Structure

```
.
├── index.html              # Main application
├── workflowy-unwrapped.html # Alternate version
├── functions/
│   └── api/
│       └── workflowy.ts    # Cloudflare Function - API proxy
├── .gitignore
└── README.md
```

## Author

Made by [Rodolfo Terriquez](https://x.com/tigerbythetail_)

## License

MIT
