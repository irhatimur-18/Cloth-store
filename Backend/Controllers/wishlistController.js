const mongoose = require("mongoose");
const Wishlist = require("../models/Wishlist");
const Product = require("../models/product");

// ==================== ADD PRODUCT TO WISHLIST ====================
const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;

        // 1. Validate Product ID
        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        // 2. Check if Product Exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // 3. Add Product Using $addToSet
        // Prevents duplicate products
        const wishlist = await Wishlist.findOneAndUpdate(
            { user: req.user.id },
            {
                $addToSet: {
                    products: productId,
                },
            },
            {
                new: true,
                upsert: true,
                setDefaultsOnInsert: true,
            }
        );

        res.status(200).json({
            success: true,
            message: "Product added to wishlist",
            wishlist,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// ==================== GET LOGGED-IN USER WISHLIST ====================
const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({
            user: req.user.id,
        }).populate("products");

        if (!wishlist) {
            return res.status(200).json({
                success: true,
                wishlist: [],
            });
        }

        res.status(200).json({
            success: true,
            wishlist,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// ==================== REMOVE PRODUCT FROM WISHLIST ====================
const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;

        // 1. Validate Product ID
        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        // 2. Find User Wishlist
        const wishlist = await Wishlist.findOne({
            user: req.user.id,
        });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found",
            });
        }

        // 3. Check if Product Exists in Wishlist
        const productExists = wishlist.products.some(
            (item) => item.toString() === productId
        );

        if (!productExists) {
            return res.status(404).json({
                success: false,
                message: "Product not found in wishlist",
            });
        }

        // 4. Remove Product Using $pull
        wishlist.products = wishlist.products.filter(
            (item) => item.toString() !== productId
        );

        await wishlist.save();

        res.status(200).json({
            success: true,
            message: "Product removed from wishlist",
            wishlist,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// ==================== EXPORT CONTROLLERS ====================
module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
};