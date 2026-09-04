const User = require("../Models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/SendEmail");
const { validationResult } = require("express-validator");


// Register User
// Register User
const registerUser = async (req, res) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array(),
            });
        }

        // Public registration can only create normal users
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user",
        });

        // Never return password in response
        const safeUser = await User.findById(user._id).select(
            "-password -resetPasswordToken -resetPasswordExpire"
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: safeUser,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
// Login User
const loginUser = async (req, res) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array(),
            });
        }

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // checkBlocked
        if (user.isBlocked) {
    return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact support.",
    });
}
    //    next



        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials",
            });
        }


        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );


        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });


    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};



// Forgot Password
const forgotPassword = async (req, res) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array(),
            });
        }


        const { email } = req.body;


        const user = await User.findOne({ email });


        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }





        const resetToken = crypto.randomBytes(32).toString("hex");


        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");


        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;


        await user.save();


        const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;


        await sendEmail({
            email: user.email,
            subject: "Password Reset Request",
            message: `Click the link below to reset your password:

${resetUrl}

This link will expire in 15 minutes.`,
        });


        res.status(200).json({
            success: true,
            message: "Password reset email sent successfully",
        });


    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};



// Reset Password
const resetPassword = async (req, res) => {
    try {

        const { password } = req.body;


        const resetPasswordToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");


        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() },
        });


        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired token",
            });
        }


        user.password = await bcrypt.hash(password, 10);

        user.resetPasswordToken = null;

        user.resetPasswordExpire = null;


        await user.save();


        res.status(200).json({
            success: true,
            message: "Password reset successfully",
        });


    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get User Profile
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateUserProfile = async (req, res) => {
    try {

        const { name, email, phone, avatar } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }


        // Check email already exists
        if (email && email !== user.email) {

            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: "Email already in use",
                });
            }

            user.email = email;
        }



        user.name = name || user.name;
        user.phone = phone || user.phone;
        user.avatar = avatar || user.avatar;


        await user.save();


        const updatedUser = await User.findById(req.user.id)
            .select("-password");


        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser,
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};




// Add Address
const addAddress = async (req, res) => {
    try {

        const { fullName, phone, country, city, postalCode, address } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        user.addresses.push({
            fullName,
            phone,
            country,
            city,
            postalCode,
            address,
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "Address added successfully",
            addresses: user.addresses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get All Addresses
const getAddresses = async (req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            addresses: user.addresses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Address
const updateAddress = async (req, res) => {
    try {

        const { fullName, phone, country, city, postalCode, address } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const userAddress = user.addresses.id(req.params.id);

        if (!userAddress) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }

        userAddress.fullName = fullName || userAddress.fullName;
        userAddress.phone = phone || userAddress.phone;
        userAddress.country = country || userAddress.country;
        userAddress.city = city || userAddress.city;
        userAddress.postalCode = postalCode || userAddress.postalCode;
        userAddress.address = address || userAddress.address;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Address updated successfully",
            addresses: user.addresses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// Delete Address
const deleteAddress = async (req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const address = user.addresses.id(req.params.id);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }

        address.deleteOne();

        await user.save();

        res.status(200).json({
            success: true,
            message: "Address deleted successfully",
            addresses: user.addresses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Set Default Address
const setDefaultAddress = async (req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const address = user.addresses.id(req.params.id);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }

        // پہلے تمام ایڈریسز کا Default ختم کریں
        user.addresses.forEach((addr) => {
            addr.isDefault = false;
        });

        // منتخب ایڈریس کو Default بنائیں
        address.isDefault = true;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Default address updated successfully",
            addresses: user.addresses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};




module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    getUserProfile,
    updateUserProfile,
    addAddress,
    getAddresses,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
};