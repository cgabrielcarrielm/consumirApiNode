const express = require("express");
const { getProtectedData } = require("../controllers/protectedController");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/protected", authenticateToken, getProtectedData);

module.exports = router;
