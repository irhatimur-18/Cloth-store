const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isBlocked: {
  type: Boolean,
  default: false,
},

    // User Profile
    phone: {
      type: String,
      default: "",
    },

    avatar: {
      type: String,
      default: "",
    },

    addresses: [
      {
        fullName: {
          type: String,
          default: "",
        },
        phone: {
          type: String,
          default: "",
        },
        country: {
          type: String,
          default: "",
        },
        city: {
          type: String,
          default: "",
        },
        postalCode: {
          type: String,
          default: "",
        },
        address: {
          type: String,
          default: "",
        },
        isDefault: {
          type: Boolean,
          default: false,
        },
      },
    ],

    // Forgot Password
    resetPasswordToken: {
      type: String,
      default: null,
    },

    resetPasswordExpire: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.User || mongoose.model("User", userSchema);