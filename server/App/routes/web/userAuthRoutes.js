const express = require("express");
const { registerUser, loginUser, logoutUser } = require("../../controllers/web/userLoginController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

module.exports = router;
