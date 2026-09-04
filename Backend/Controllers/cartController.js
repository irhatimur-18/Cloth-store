const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/product");

// ======================================================
// 1. ADD PRODUCT TO CART
// ======================================================
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const parsedQuantity = Number(quantity);

    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a valid integer greater than 0",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.stock < 1) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock",
      });
    }

    let cart = await Cart.findOne({
      user: req.user.id,
    });

    if (!cart) {
      if (parsedQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items are available in stock`,
        });
      }

      cart = await Cart.create({
        user: req.user.id,
        products: [
          {
            product: productId,
            quantity: parsedQuantity,
          },
        ],
      });

      const populatedCart = await Cart.findById(cart._id)
        .populate("products.product");

      return res.status(201).json({
        success: true,
        message: "Product added to cart successfully",
        cart: populatedCart,
      });
    }

    const productIndex = cart.products.findIndex(
      (item) =>
        item.product.toString() === productId.toString()
    );

    if (productIndex > -1) {
      const newQuantity =
        cart.products[productIndex].quantity +
        parsedQuantity;

      if (newQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Cannot add more items. Only ${product.stock} items are available in stock`,
        });
      }

      cart.products[productIndex].quantity = newQuantity;
    } else {
      if (parsedQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items are available in stock`,
        });
      }

      cart.products.push({
        product: productId,
        quantity: parsedQuantity,
      });
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("products.product");

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. GET CART
// ======================================================
const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({
      user: req.user.id,
    }).populate("products.product");

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is empty",
        cart: {
          user: req.user.id,
          products: [],
        },
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. UPDATE CART PRODUCT QUANTITY
// ======================================================
const updateCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const parsedQuantity = Number(quantity);

    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a valid integer greater than 0",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (parsedQuantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items are available in stock`,
      });
    }

    const cart = await Cart.findOne({
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const cartProduct = cart.products.find(
      (item) =>
        item.product.toString() === productId.toString()
    );

    if (!cartProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    cartProduct.quantity = parsedQuantity;

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("products.product");

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cart: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. REMOVE PRODUCT FROM CART
// ======================================================
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const cart = await Cart.findOne({
      user: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const productExists = cart.products.some(
      (item) =>
        item.product.toString() === productId.toString()
    );

    if (!productExists) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    cart.products = cart.products.filter(
      (item) =>
        item.product.toString() !== productId.toString()
    );

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("products.product");

    return res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
      cart: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 5. CLEAR CART
// ======================================================
const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({
      user: req.user.id,
    });

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is already empty",
      });
    }

    cart.products = [];

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      cart,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// EXPORTS
// ======================================================
module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
};