const express = require("express");
const router = express.Router();

const {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
} = require("../Controllers/ProductController");

const { protect } = require("../Middleware/authMiddleware");
const { adminOnly } = require("../Middleware/roleMiddleware");
const upload = require("../Middleware/multer");


// ==================== CREATE PRODUCT (Admin Only) ====================
router.post(
    "/create",
    protect,
    adminOnly,
    upload.single("image"),
    createProduct
);


// ==================== GET ALL PRODUCTS (Public) ====================
router.get(
    "/all",
    getAllProducts
);


// ==================== GET SINGLE PRODUCT (Public) ====================
router.get(
    "/:id",
    getSingleProduct
);


// ==================== UPDATE PRODUCT (Admin Only) ====================
router.put(
    "/update/:id",
    protect,
    adminOnly,
    upload.single("image"),
    updateProduct
);


// ==================== DELETE PRODUCT (Admin Only) ====================
router.delete(
    "/delete/:id",
    protect,
    adminOnly,
    deleteProduct
);


module.exports = router;