# Cloud Resource Load Balancer (Random)

**Mini project — Visual simulation**

This is a lightweight front-end simulation of a cloud load balancer using the **Random** algorithm. It's built with plain HTML, CSS, and JavaScript. The simulator shows multiple virtual servers, assigns incoming requests randomly, and displays live logs and load bars.

## Features
- Random request distribution among servers
- Adjustable server count (2–8) and request rate (1–10 req/sec)
- Animated request bubbles and live request log
- Dark modern theme suitable for demos and presentations
- One-file deployable to GitHub Pages or Vercel (static site)

## How to run locally
1. Clone or download the project and open `index.html` in any modern browser.
2. Adjust server count and request rate using sliders.
3. Click **Start** to begin simulation; **Stop** to pause; **Reset** to clear counts.

## Files
- `index.html` — Main UI
- `style.css` — Dark modern theme styling
- `script.js` — Random load balancer logic and UI interactions
- `README.md` — This documentation

## Deployment
- **GitHub Pages:** create a repo, push files to `main` branch, enable GitHub Pages in repo settings (serve from root).
- **Vercel:** import the GitHub repo in Vercel and deploy as a static site.

## Notes for submission
- Explain the algorithm: Random balancing selects a server uniformly at random for each incoming request. It’s simple but can lead to uneven distribution compared to Round Robin or Least Connections.
- Discuss improvements: weighted random, health checks, sticky sessions, least-connections, consistent hashing.

## Author
**Ajay Prabu RK** — College mini project submission
