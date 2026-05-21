const express = require("express");
const router = express.Router();
const authRoutes = require("./auth");
const firstnameRoutes = require("./firstname");
const auth = require("../middlewares/auth");

router.use("/", authRoutes);
router.use("/firstnames", firstnameRoutes);
router.use("/firstnames", auth, firstnameRoutes);

module.exports = router;