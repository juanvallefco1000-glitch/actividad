const express = require("express");
const { healthCheck, home } = require("../controllers/health.controller");

const router = express.Router();

router.get("/", home);
router.get("/health", healthCheck);

module.exports = router;