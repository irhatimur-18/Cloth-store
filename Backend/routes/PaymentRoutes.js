const express = require("express");

const router = express.Router();

const {
  createCheckoutSession,
} = require("../controllers/PaymentController");

const { protect } = require("../Middleware/authMiddleware");

// ==========================================
// Create Stripe Checkout Session
// ==========================================
router.post(
  "/create-checkout-session",
  protect,
  createCheckoutSession
);

module.exports = router;