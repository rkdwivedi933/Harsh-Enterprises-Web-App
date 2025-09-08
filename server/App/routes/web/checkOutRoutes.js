const express = require("express");
const { checkOutInsert } = require("../../controllers/web/checkOutController");

const router = express.Router();

router.post("/insertCheckOut", checkOutInsert);

module.exports = router;
