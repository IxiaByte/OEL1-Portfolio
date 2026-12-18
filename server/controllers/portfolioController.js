const projects = require("../../database/projects.json");

exports.getHealth = (req, res) => {
  res.json({ status: "ok", service: "EPortfolio 3-Tier API" });
};

exports.getProjects = (req, res) => {
  const { category } = req.query;
  const filtered = category && category !== "all"
    ? projects.filter((p) => p.category === category)
    : projects;

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
};
