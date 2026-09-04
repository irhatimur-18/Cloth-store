const Stripe = require("stripe");
const Order = require("../models/Order");

console.log(
  "Stripe Secret Key:",
  process.env.STRIPE_SECRET_KEY ? "Loaded ✅" : "Missing ❌"
);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ==========================================
// Create Stripe Checkout Session
// ==========================================
const createCheckoutSession = async (req, res) => {
  try {
    const { orderId } = req.body;

    // Find user's order
    const order = await Order.findOne({
      _id: orderId,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Only Online payment orders allowed
    if (order.paymentMethod !== "Online") {
      return res.status(400).json({
        success: false,
        message: "This order is not an online payment order",
      });
    }

    // Prevent duplicate payment
    if (order.paymentStatus === "Paid") {
      return res.status(400).json({
        success: false,
        message: "Order is already paid",
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      payment_method_types: ["card"],

      line_items: [
        {
          price_data: {
            currency: "pkr",

            product_data: {
              name: `Order #${order._id}`,
            },

            unit_amount: Math.round(order.finalTotal * 100),
          },

          quantity: 1,
        },
      ],

      metadata: {
        orderId: order._id.toString(),
        userId: req.user.id.toString(),
      },

      success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${process.env.FRONTEND_URL}/payment-cancelled`,
    });

    res.status(200).json({
      success: true,
      message: "Checkout session created successfully",
      sessionId: session.id,
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create checkout session",
      error: error.message,
    });
  }
};

// ==========================================
// Stripe Webhook
// ==========================================
const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error(
      "Stripe Webhook Signature Error:",
      error.message
    );

    return res.status(400).send(
      `Webhook Error: ${error.message}`
    );
  }

  try {
    switch (event.type) {
      // ==========================================
      // Payment Successful
      // ==========================================
      case "checkout.session.completed": {
        const session = event.data.object;

        const orderId = session.metadata?.orderId;

        if (!orderId) {
          console.error(
            "Order ID missing in Stripe metadata"
          );

          break;
        }

        // Find order
        const order = await Order.findById(orderId);

        if (!order) {
          console.error(
            "Order not found:",
            orderId
          );

          break;
        }

        // Prevent duplicate webhook processing
        if (order.paymentStatus === "Paid") {
          console.log(
            `Order ${orderId} is already marked as Paid`
          );

          break;
        }

        // Update payment status
        order.paymentStatus = "Paid";

        // Save Stripe payment details
        order.paymentDetails = {
          transactionId: session.payment_intent,
          paymentGateway: "Stripe",
          paidAt: new Date(),
        };

        await order.save();

        console.log(
          `Payment successful. Order ${orderId} marked as Paid ✅`
        );

        break;
      }

      default:
        console.log(
          `Unhandled Stripe event: ${event.type}`
        );
    }

    return res.status(200).json({
      received: true,
    });
  } catch (error) {
    console.error(
      "Stripe Webhook Processing Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Webhook processing failed",
      error: error.message,
    });
  }
};

// ==========================================
// Export Controllers
// ==========================================
module.exports = {
  createCheckoutSession,
  stripeWebhook,
};