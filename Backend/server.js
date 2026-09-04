require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

const { errorHandler } = require("./Middleware/errorMiddlewere");

const apiLimiter = require("./Middleware/rateLimiter");
const productRoutes = require("./routes/ProductRoutes");
const authRoutes = require("./routes/UserRoutes");
const cartRoutes = require("./routes/cartRoutes");
const OrderRoutes = require("./routes/OrderRoutes");
const ReviewRoutes = require("./routes/ReviewRoutes");
const wishlistRoutes = require("./routes/WishlistRoutes");
const couponRoutes = require("./routes/CouponRoutes");
const AdminRoutes = require("./routes/AdminRoutes");
const paymentRoutes = require("./routes/PaymentRoutes");
const ContactRoutes = require("./routes/ContactRoutes");
const newsletterRoutes = require("./routes/NewsletterRoutes");

const {
  stripeWebhook,
} = require("./controllers/PaymentController");

const app = express();

/* ==================== SECURITY ==================== */

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

/* ==================== CORS ==================== */

app.use(cors());

/* ==================== RATE LIMITER ==================== */

app.use(apiLimiter);

/* ==================== STRIPE WEBHOOK ==================== */

app.post(
  "/api/payment/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

/* ==================== JSON PARSER ==================== */

app.use(express.json());

/* ==================== STATIC UPLOADS ==================== */

const uploadsPath = path.join(__dirname, "uploads");

app.use("/uploads", express.static(uploadsPath));

/* ==================== API ROUTES ==================== */

app.use("/api/product", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", OrderRoutes);
app.use("/api/reviews", ReviewRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/admin", AdminRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/contact", ContactRoutes);
app.use("/api/newsletter", newsletterRoutes);

/* ==================== DATABASE ==================== */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Database Connected Successfully! 🎉");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err);
  });

/* ==================== ROOT ROUTE ==================== */

app.get("/", (req, res) => {
  res.send("Clothing Store API Running");
});

/* ==================== 404 ROUTE ==================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/* ==================== GLOBAL ERROR HANDLER ==================== */

app.use(errorHandler);

/* ==================== START SERVER ==================== */

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});