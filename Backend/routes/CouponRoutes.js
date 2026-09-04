const express = require("express");
const router = express.Router();

const {
  createCoupon,
  getCoupons,
  getCoupon,
  updateCoupon,
  deleteCoupon,
  applyCoupon,
} = require("../Controllers/CouponController");

const { protect } = require("../Middleware/authMiddleware");

// Create Coupon
router.post("/", protect, createCoupon);

// Get All Coupons
router.get("/", getCoupons);

// Apply Coupon
// Keep this BEFORE /:id
router.post("/apply", protect, applyCoupon);

// Get Single Coupon
router.get("/:id", getCoupon);

// Update Coupon
router.put("/:id", protect, updateCoupon);

// Delete Coupon
router.delete("/:id", protect, deleteCoupon);

module.exports = router;