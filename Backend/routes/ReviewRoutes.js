const express = require("express");
const router = express.Router();

const {
    addReview,
    getAllReviews,
    getProductReviews,
    updateReview,
    deleteReview
} = require("../Controllers/ReviewController");

const { protect } = require("../Middleware/authMiddleware");


// ==================== GET ALL REVIEWS ====================
router.get("/", getAllReviews);


// ==================== ADD REVIEW ====================
router.post("/add", protect, addReview);


// ==================== GET PRODUCT REVIEWS ====================
router.get("/product/:productId", getProductReviews);


// ==================== UPDATE REVIEW ====================
router.put("/update/:reviewId", protect, updateReview);


// ==================== DELETE REVIEW ====================
router.delete("/delete/:reviewId", protect, deleteReview);


module.exports = router;