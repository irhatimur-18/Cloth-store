const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: `"CLOTHIFY Website" <${process.env.EMAIL_USER}>`,
        to: options.to || process.env.EMAIL_USER,
        replyTo: options.replyTo,
        subject: options.subject,
        text: options.message,
    };

    console.log("Sending Email:", mailOptions);

    const info = await transporter.sendMail(mailOptions);

    console.log("Email sent successfully:", info.messageId);

    return info;
};

module.exports = sendEmail;