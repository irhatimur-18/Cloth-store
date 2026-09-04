const express = require("express");

const router = express.Router();

const {
  subscribeNewsletter,
} = require("../Controllers/NewsletterController");

router.post("/subscribe", subscribeNewsletter);

module.exports = router;