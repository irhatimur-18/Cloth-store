const express = require("express");
const router = express.Router();
const { protect } = require("../Middleware/authMiddleware");

const {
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
} = require("../controllers/UserController");

const {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
} = require("../Validations/userValidation");


router.post("/register", registerValidation, registerUser);

router.post("/login", loginValidation, loginUser);

router.post(
  "/forgot-password",
  forgotPasswordValidation,
  forgotPassword
);

router.put("/reset-password/:token",
    resetPassword
);
router.get("/profile",protect,getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.post("/address", protect, addAddress);
router.get("/address", protect, getAddresses);
router.put("/address/:id", protect, updateAddress);
router.delete("/address/:id", protect, deleteAddress);
router.put("/address/default/:id", protect, setDefaultAddress);

module.exports = router;