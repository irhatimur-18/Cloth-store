const sendEmail = require("../utils/SendEmail");

const sendContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const emailMessage = `
New Contact Message from CLOTHIFY Website

Name:
${name}

Email:
${email}

Subject:
${subject}

Message:
${message}

--------------------------------
CLOTHIFY Contact Form
`;

    await sendEmail({
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `CLOTHIFY Contact: ${subject}`,
      message: emailMessage,
    });

    res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendContactMessage,
};