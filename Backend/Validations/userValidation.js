const { body } = require("express-validator");


// Register Validation
const registerValidation = [
    body("name")
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isEmail()
        .withMessage("Valid email is required"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
];


// Login Validation
const loginValidation = [
    body("email")
        .isEmail()
        .withMessage("Valid email is required"),

    body("password")
        .notEmpty()
        .withMessage("Password is required"),
];


// Forgot Password Validation
const forgotPasswordValidation = [
    body("email")
        .isEmail()
        .withMessage("Valid email is required"),
];


module.exports = {
    registerValidation,
    loginValidation,
    forgotPasswordValidation,
};