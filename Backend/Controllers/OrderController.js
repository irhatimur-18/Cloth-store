const mongoose = require("mongoose");
const Order = require("../models/Order");
const Coupon = require("../models/coupon");
const Cart = require("../models/Cart");
const User = require("../models/User");
const Product = require("../models/product");

// ==================== 1. PLACE ORDER ====================
const placeOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      couponCode,
      shippingAddress,
      paymentMethod,
    } = req.body;

    // ==================== START TRANSACTION ====================
    session.startTransaction();

    // ==================== GET USER CART ====================
    const cart = await Cart.findOne({
      user: req.user.id,
    })
      .populate("products.product")
      .session(session);

    // ==================== CHECK CART ====================
    if (!cart || cart.products.length === 0) {
      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // ==================== 2. STOCK VALIDATION ====================
    for (const item of cart.products) {
      // Product does not exist
      if (!item.product) {
        await session.abortTransaction();

        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      // Product is out of stock
      if (item.product.stock === 0) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: `${item.product.name} is out of stock`,
        });
      }

      // Requested quantity is greater than available stock
      if (item.quantity > item.product.stock) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.product.name}. Available stock: ${item.product.stock}`,
        });
      }
    }

    // ==================== 3. CALCULATE ORIGINAL TOTAL ====================
    let originalTotal = 0;

    cart.products.forEach((item) => {
      originalTotal += item.product.price * item.quantity;
    });

    // ==================== 4. COUPON VARIABLES ====================
    let discount = 0;
    let finalTotal = originalTotal;
    let appliedCoupon = "";
    let coupon = null;

    // ==================== COUPON LOGIC ====================
    if (couponCode) {
      coupon = await Coupon.findOne({
        code: couponCode,
      }).session(session);

      // Coupon not found
      if (!coupon) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: "Invalid coupon code",
        });
      }

      // Coupon inactive
      if (!coupon.isActive) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: "Coupon is inactive",
        });
      }

      // Coupon expired
      if (
        coupon.expiryDate &&
        new Date(coupon.expiryDate) < new Date()
      ) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: "Coupon has expired",
        });
      }

      // Minimum order amount
      if (
        coupon.minOrderAmount &&
        originalTotal < coupon.minOrderAmount
      ) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: `Minimum order amount is ${coupon.minOrderAmount}`,
        });
      }

      // Usage limit
      if (
        coupon.usageLimit &&
        coupon.usedCount >= coupon.usageLimit
      ) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: "Coupon usage limit reached",
        });
      }

      // ==================== CALCULATE DISCOUNT ====================
      if (coupon.discountType === "percentage") {
        discount =
          (originalTotal * coupon.discount) / 100;

        // Maximum discount limit
        if (
          coupon.maxDiscount &&
          discount > coupon.maxDiscount
        ) {
          discount = coupon.maxDiscount;
        }
      } else if (coupon.discountType === "fixed") {
        discount = coupon.discount;
      }

      // Prevent negative total
      if (discount > originalTotal) {
        discount = originalTotal;
      }

      finalTotal = originalTotal - discount;

      appliedCoupon = coupon.code;
    }

    // ==================== 5. PREPARE ORDER PRODUCTS ====================
    const orderProducts = cart.products.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    }));

    // ==================== 6. ATOMIC STOCK DECREASE ====================
    for (const item of cart.products) {
      const updatedProduct =
        await Product.findOneAndUpdate(
          {
            _id: item.product._id,
            stock: {
              $gte: item.quantity,
            },
          },
          {
            $inc: {
              stock: -item.quantity,
            },
          },
          {
            new: true,
            session,
          }
        );

      // Stock became insufficient
      if (!updatedProduct) {
        await session.abortTransaction();

        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.product.name}`,
        });
      }
    }

    // ==================== 7. CREATE ORDER ====================
    const [order] = await Order.create(
      [
        {
          user: req.user.id,

          products: orderProducts,

          shippingAddress,

          originalTotal,
          discount,
          finalTotal,
          coupon: appliedCoupon,

          paymentMethod: paymentMethod || "COD",
          paymentStatus: "Pending",
          status: "Pending",
        },
      ],
      {
        session,
      }
    );

    // ==================== 8. UPDATE COUPON USAGE ====================
    if (coupon) {
      coupon.usedCount += 1;

      await coupon.save({
        session,
      });
    }

    // ==================== 9. CLEAR CART ====================
    cart.products = [];

    await cart.save({
      session,
    });

    // ==================== COMMIT TRANSACTION ====================
    await session.commitTransaction();

    // ==================== 10. SUCCESS RESPONSE ====================
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    // ==================== ROLLBACK TRANSACTION ====================
    await session.abortTransaction();

    console.error(
      "Place Order Transaction Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  } finally {
    // ==================== END SESSION ====================
    await session.endSession();
  }
};

// ==================== 2. GET MY ORDERS ====================
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).populate("products.product");

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== 3. GET ORDER BY ID ====================
// ==================== 3. GET ORDER BY ID ====================
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email phone")
      .populate("products.product");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Get Order By ID Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ==================== 4. UPDATE ORDER STATUS ====================
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== 5. GET ALL ORDERS (ADMIN) ====================
const getAllOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      search,
    } = req.query;

    // ==================== PAGINATION ====================
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    // ==================== ORDER FILTER ====================
    const filter = {};

    // ==================== STATUS FILTER ====================
    if (status) {
      filter.status = status;
    }

    // ==================== SEARCH USER ====================
    if (search) {
      const users = await User.find({
        $or: [
          {
            name: {
              $regex: search,
              $options: "i",
            },
          },
          {
            email: {
              $regex: search,
              $options: "i",
            },
          },
        ],
      }).select("_id");

      const userIds = users.map(
        (user) => user._id
      );

      filter.user = {
        $in: userIds,
      };
    }

    // ==================== GET ORDERS ====================
    const orders = await Order.find(filter)
      .populate("user", "name email")
      .populate("products.product")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    // ==================== TOTAL ORDERS ====================
    const totalOrders =
      await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",

      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(
          totalOrders / limitNumber
        ),
        totalOrders,
        limit: limitNumber,
      },

      orders,
    });
  } catch (error) {
    console.error(
      "Admin Get Orders Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// ==================== EXPORTS ====================
module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
};