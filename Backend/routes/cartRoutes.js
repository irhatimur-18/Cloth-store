const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
} = require("../controllers/CartController");

const { protect } = require("../middleware/authMiddleware");

// Add Product to Cart
router.post("/add", protect, addToCart);

// Get User Cart
router.get("/", protect, getCart);

// Update Cart Quantity
router.put("/update", protect, updateCart);

// Remove Product from Cart
router.delete("/remove", protect, removeFromCart);

// Clear Cart
router.delete("/clear", protect, clearCart);

module.exports = router;