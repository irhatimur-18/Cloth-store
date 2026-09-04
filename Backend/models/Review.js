const mongoose = require("mongoose");

// ==================== REVIEW SCHEMA ====================
const reviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5
        },

        comment: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);


// ==================== ONE USER = ONE REVIEW PER PRODUCT ====================
reviewSchema.index(
    { user: 1, product: 1 },
    { unique: true }
);


// ==================== EXPORT REVIEW MODEL ====================
module.exports = mongoose.model("Review", reviewSchema);