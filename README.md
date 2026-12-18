# EPortfolio — 3-Tier Architecture Lab

Personal portfolio for **Syeda Ariba Bukhari (IxiaByte)** structured for lab evaluation using a 3-tier architecture with zero external CSS frameworks.

## Architecture
- **Tier 1 (Presentation):** `client/index.html`, `client/css/style.css`, `client/js/script.js`
- **Tier 2 (Application / API):** `server/server.js`, `server/routes/portfolioRoutes.js`, `server/controllers/portfolioController.js`
- **Tier 3 (Data):** `database/projects.json`, `database/schema.sql`

## Run Locally
```bash
npm init -y
npm install express
node server/server.js





---

### Final Execution Plan

| Step | File / Tier | Verification Check |
| :--- | :--- | :--- |
| **1** | `client/index.html`, `css/style.css`, `js/script.js` | Browser renders layout, typing effect, and project filters with zero 404s |
| **2** | `server/server.js`, `routes/`, `controllers/` | `node server/server.js` logs port `3000` with no module errors |
| **3** | `database/projects.json`, `schema.sql` | `GET /api/projects` returns all 6 items in JSON |
| **4** | `README.md` | Documents all 3 tiers and startup commands for grading |
