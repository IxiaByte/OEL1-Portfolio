# EPortfolio — 3-Tier Architecture Lab

Personal portfolio for **Syeda Ariba Bukhari (IxiaByte)** using a 3-tier architecture.

## Architecture
- **Tier 1 (Presentation):** `client/index.html`, `client/css/style.css`, `client/js/script.js`
- **Tier 2 (Application / API):** `server/server.js`, `server/routes/portfolioRoutes.js`, `server/controllers/portfolioController.js`
- **Tier 3 (Data):** `database/projects.json`, `database/schema.sql`

## Run Locally
```bash
npm init -y
npm install express
node server/server.js
