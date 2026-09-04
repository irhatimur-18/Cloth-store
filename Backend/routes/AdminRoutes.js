const express = require("express");
const router = express.Router();

const {
  adminLogin,
  getDashboardStats,
  getSalesAnalytics,
  getAllUsers,
  getSingleUser,
  createUserByAdmin,
  updateUserRole,
  blockUser,
  unblockUser,
  deleteUser,
  updateOrderStatus,
} = require("../Controllers/AdminController");

const { getAllOrders } = require("../Controllers/OrderController");

const { protect } = require("../Middleware/authMiddleware");
const { adminMiddleware } = require("../Middleware/adminMiddlewere");

// ==========================================
// Admin Login
// ==========================================
router.post("/login", adminLogin);

// ==========================================
// Admin Dashboard Overview
// ==========================================
router.get(
  "/dashboard",
  protect,
  adminMiddleware,
  getDashboardStats
);

// ==========================================
// Admin Sales & Revenue Analytics
// ==========================================
router.get(
  "/sales-analytics",
  protect,
  adminMiddleware,
  getSalesAnalytics
);

// ==========================================
// Admin - Get All Orders
// ==========================================
router.get(
  "/orders",
  protect,
  adminMiddleware,
  getAllOrders
);

// ==========================================
// Admin - Update Order Status
// ==========================================
router.put(
  "/orders/:id/status",
  protect,
  adminMiddleware,
  updateOrderStatus
);

// ==========================================
// Admin - Get All Users
// ==========================================
router.get(
  "/users",
  protect,
  adminMiddleware,
  getAllUsers
);

// ==========================================
// Admin - Get Single User
// ==========================================
router.get(
  "/users/:id",
  protect,
  adminMiddleware,
  getSingleUser
);

// ==========================================
// Admin - Create User / Admin
// ==========================================
router.post(
  "/users",
  protect,
  adminMiddleware,
  createUserByAdmin
);

// ==========================================
// Admin - Change User Role
// ==========================================
router.put(
  "/users/:id/role",
  protect,
  adminMiddleware,
  updateUserRole
);

// ==========================================
// Admin - Block User
// ==========================================
router.put(
  "/users/:id/block",
  protect,
  adminMiddleware,
  blockUser
);

// ==========================================
// Admin - Unblock User
// ==========================================
router.put(
  "/users/:id/unblock",
  protect,
  adminMiddleware,
  unblockUser
);

// ==========================================
// Admin - Delete User
// ==========================================
router.delete(
  "/users/:id",
  protect,
  adminMiddleware,
  deleteUser
);

module.exports = router;