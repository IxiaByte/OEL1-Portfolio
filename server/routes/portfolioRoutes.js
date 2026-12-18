const express = require("express");
const router = express.Router();
const { getProjects, getHealth } = require("../controllers/portfolioController");

router.get("/health", getHealth);
router.get("/projects", getProjects);

module.exports = router;
