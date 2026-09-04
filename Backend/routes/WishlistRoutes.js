const express = require("express");
const router = express.Router();

const {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
} = require("../Controllers/wishlistController");

const {protect} = require("../Middleware/authMiddleware");

// Add Product to Wishlist
router.post("/add", protect, addToWishlist);

// Get Logged-in User Wishlist
router.get("/", protect, getWishlist);

// Remove Product from Wishlist
router.delete("/remove/:productId", protect, removeFromWishlist);

module.exports = router;