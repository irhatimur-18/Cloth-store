const Newsletter = require("../models/Newsletter");

// Subscribe to newsletter
const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Check existing subscriber
    const existingSubscriber = await Newsletter.findOne({
      email: normalizedEmail,
    });

    if (existingSubscriber) {
      if (existingSubscriber.isSubscribed) {
        return res.status(409).json({
          success: false,
          message: "This email is already subscribed.",
        });
      }

      // Re-subscribe
      existingSubscriber.isSubscribed = true;
      await existingSubscriber.save();

      return res.status(200).json({
        success: true,
        message: "You have successfully subscribed again.",
      });
    }

    // Create new subscriber
    await Newsletter.create({
      email: normalizedEmail,
    });

    return res.status(201).json({
      success: true,
      message: "Successfully subscribed to our newsletter!",
    });
  } catch (error) {
    console.error("Newsletter Subscribe Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

module.exports = {
  subscribeNewsletter,
};