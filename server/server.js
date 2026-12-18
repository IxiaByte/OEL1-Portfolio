const express = require("express");
const path = require("path");
const portfolioRoutes = require("./routes/portfolioRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  next();
});

app.use(express.static(path.join(__dirname, "../client"), { etag: false, lastModified: false }));
app.use("/api", portfolioRoutes);

app.listen(PORT, () => {
  console.log(`EPortfolio server running at http://localhost:${PORT}`);
});
