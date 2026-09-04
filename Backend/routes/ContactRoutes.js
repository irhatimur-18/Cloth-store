const express = require("express");

const {
    sendContactMessage,
} = require("../Controllers/ContactController");

const router = express.Router();

router.post("/", sendContactMessage);

module.exports = router;