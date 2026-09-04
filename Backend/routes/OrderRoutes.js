const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} = require("../Controllers/OrderController");

const { protect } = require("../Middleware/authMiddleware");
const { adminMiddleware } = require("../Middleware/adminMiddlewere");


router.post("/place-order", protect, placeOrder);

router.get("/my-orders", protect, getMyOrders);

router.get("/:id", protect, getOrderById);


// Admin routes
router.get("/", protect, adminMiddleware, getAllOrders);

router.put(
  "/:id/status",
  protect,
  adminMiddleware,
  updateOrderStatus
);


module.exports = router;