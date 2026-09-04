const Coupon = require("../models/coupon");

// Create Coupon
const createCoupon = async (req, res) => {
try {
const coupon = await Coupon.create(req.body);

res.status(201).json({
  success: true,
  message: "Coupon created successfully",
  coupon,
});

} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

// Get All Coupons
const getCoupons = async (req, res) => {
try {
const coupons = await Coupon.find().sort({ createdAt: -1 });

res.status(200).json({
  success: true,
  count: coupons.length,
  coupons,
});

} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

// Get Single Coupon
const getCoupon = async (req, res) => {
try {
const coupon = await Coupon.findById(req.params.id);

if (!coupon) {
  return res.status(404).json({
    success: false,
    message: "Coupon not found",
  });
}

res.status(200).json({
  success: true,
  coupon,
});

} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

// Update Coupon
const updateCoupon = async (req, res) => {
try {
const coupon = await Coupon.findByIdAndUpdate(
req.params.id,
req.body,
{
new: true,
runValidators: true,
}
);

if (!coupon) {
  return res.status(404).json({
    success: false,
    message: "Coupon not found",
  });
}

res.status(200).json({
  success: true,
  message: "Coupon updated successfully",
  coupon,
});

} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

// Delete Coupon
const deleteCoupon = async (req, res) => {
try {
const coupon = await Coupon.findById(req.params.id);

if (!coupon) {
  return res.status(404).json({
    success: false,
    message: "Coupon not found",
  });
}

await Coupon.findByIdAndDelete(req.params.id);

res.status(200).json({
  success: true,
  message: "Coupon deleted successfully",
});

} catch (error) {
res.status(500).json({
success: false,
message: error.message,
});
}
};

// Apply Coupon
const applyCoupon = async (req, res) => {
try {
console.log("========== APPLY COUPON ==========");
console.log("BODY:", req.body);

const { code, totalAmount } = req.body;

if (!code) {
  return res.status(400).json({
    success: false,
    message: "Coupon code is required",
  });
}

if (totalAmount === undefined || totalAmount === null) {
  return res.status(400).json({
    success: false,
    message: "Total amount is required",
  });
}

const coupon = await Coupon.findOne({
  code: code.trim().toUpperCase(),
  isActive: true,
});

console.log("FOUND COUPON:", coupon);

if (!coupon) {
  console.log("❌ COUPON NOT FOUND");

  return res.status(400).json({
    success: false,
    message: "Invalid coupon code",
  });
}

if (
  coupon.expiryDate &&
  coupon.expiryDate < new Date()
) {
  return res.status(400).json({
    success: false,
    message: "Coupon expired",
  });
}

if (totalAmount < coupon.minOrderAmount) {
  return res.status(400).json({
    success: false,
    message: `Minimum order should be ${coupon.minOrderAmount}`,
  });
}

let discount = 0;

if (coupon.discountType === "percentage") {
  discount = (totalAmount * coupon.discount) / 100;

  if (
    coupon.maxDiscount > 0 &&
    discount > coupon.maxDiscount
  ) {
    discount = coupon.maxDiscount;
  }
} else {
  discount = coupon.discount;
}

const finalAmount = Math.max(
  0,
  totalAmount - discount
);

console.log("DISCOUNT:", discount);
console.log("FINAL AMOUNT:", finalAmount);

return res.status(200).json({
  success: true,
  message: "Coupon applied successfully",
  coupon: coupon.code,
  discount,
  finalAmount,
});

} catch (error) {
console.error("Apply Coupon Error:", error);

return res.status(500).json({
  success: false,
  message: error.message,
});

}
};

module.exports = {
createCoupon,
getCoupons,
getCoupon,
updateCoupon,
deleteCoupon,
applyCoupon,
};
