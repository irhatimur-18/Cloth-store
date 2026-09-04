import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Checkout = () => {
const navigate = useNavigate();

const [cart, setCart] = useState(null);
const [addresses, setAddresses] = useState([]);

const [selectedAddress, setSelectedAddress] = useState("");

const [loading, setLoading] = useState(true);
const [placingOrder, setPlacingOrder] = useState(false);

const [error, setError] = useState("");
const [success, setSuccess] = useState("");

const [couponCode, setCouponCode] = useState("");
const [couponLoading, setCouponLoading] = useState(false);
const [couponMessage, setCouponMessage] = useState("");

const [discount, setDiscount] = useState(0);

const [paymentMethod, setPaymentMethod] = useState("COD");

// ======================================================
// FETCH CART
// ======================================================
const fetchCart = async () => {
try {
const response = await API.get("/cart");

  console.log("CHECKOUT CART:", response.data);

  setCart(response.data.cart || { products: [] });
} catch (error) {
  console.error("Checkout Cart Error:", error);

  setError(
    error.response?.data?.message ||
      "Unable to load cart"
  );
}

};

// ======================================================
// FETCH ADDRESSES
// ======================================================
const fetchAddresses = async () => {
try {
const response = await API.get("/auth/address");

  console.log("CHECKOUT ADDRESSES:", response.data);

  const userAddresses = response.data.addresses || [];

  setAddresses(userAddresses);

  const defaultAddress = userAddresses.find(
    (address) => address.isDefault
  );

  if (defaultAddress) {
    setSelectedAddress(defaultAddress._id);
  } else if (userAddresses.length > 0) {
    setSelectedAddress(userAddresses[0]._id);
  }
} catch (error) {
  console.error("Address Fetch Error:", error);

  setError(
    error.response?.data?.message ||
      "Unable to load addresses"
  );
}

};

// ======================================================
// INITIAL DATA
// ======================================================
useEffect(() => {
const loadCheckout = async () => {
setLoading(true);

  await Promise.all([
    fetchCart(),
    fetchAddresses(),
  ]);

  setLoading(false);
};

loadCheckout();

}, []);

// ======================================================
// CALCULATE SUBTOTAL
// ======================================================
const subtotal = (cart?.products || []).reduce(
(total, item) => {
if (!item.product) {
return total;
}

  return (
    total +
    Number(item.product.price || 0) *
      Number(item.quantity || 0)
  );
},
0

);

// ======================================================
// SHIPPING
// ======================================================
const shipping = subtotal > 0 ? 0 : 0;

// ======================================================
// FINAL TOTAL
// ======================================================
const finalTotal = Math.max(
0,
subtotal + shipping - discount
);

// ======================================================
// APPLY COUPON
// ======================================================
const applyCoupon = async () => {
if (!couponCode.trim()) {
setCouponMessage("Please enter a coupon code.");
setDiscount(0);
return;
}

if (subtotal <= 0) {
  setCouponMessage("Your cart is empty.");
  setDiscount(0);
  return;
}

try {
  setCouponLoading(true);
  setCouponMessage("");

  const response = await API.post("/coupons/apply", {
    code: couponCode.trim().toUpperCase(),
    totalAmount: subtotal,
  });

  console.log("COUPON RESPONSE:", response.data);

  const couponDiscount = Number(
    response.data.discount || 0
  );

  setDiscount(couponDiscount);

  setCouponMessage(
    response.data.message ||
      `Coupon ${response.data.coupon || couponCode.toUpperCase()} applied successfully.`
  );
} catch (error) {
  console.error("Coupon Error:", error);

  setDiscount(0);

  setCouponMessage(
    error.response?.data?.message ||
      "Invalid or expired coupon."
  );
} finally {
  setCouponLoading(false);
}

};

// ======================================================
// PLACE ORDER
// ======================================================
const placeOrder = async () => {
setError("");
setSuccess("");

if (!selectedAddress) {
  setError("Please select a shipping address.");
  return;
}

if (!cart?.products?.length) {
  setError("Your cart is empty.");
  return;
}

try {
  setPlacingOrder(true);

  const address = addresses.find(
    (item) => item._id === selectedAddress
  );

  if (!address) {
    setError("Selected address not found.");
    return;
  }

  const shippingAddress = {
    fullName: address.fullName,
    phone: address.phone,
    country: address.country,
    city: address.city,
    postalCode: address.postalCode,
    address: address.address,
  };

  const orderData = {
    shippingAddress,
    paymentMethod,
    couponCode: couponCode.trim() || undefined,
  };

  console.log("PLACE ORDER DATA:", orderData);

  const response = await API.post(
    "/orders/place-order",
    orderData
  );

  console.log(
    "PLACE ORDER RESPONSE:",
    response.data
  );

  setSuccess(
    response.data.message ||
      "Order placed successfully."
  );

  // ==================================================
  // ONLINE PAYMENT
  // ==================================================
  if (
    paymentMethod === "Online" &&
    response.data.url
  ) {
    window.location.href = response.data.url;
    return;
  }

  // ==================================================
  // COD
  // ==================================================
  setTimeout(() => {
    navigate("/orders");
  }, 1000);

} catch (error) {
  console.error("Place Order Error:", error);

  setError(
    error.response?.data?.message ||
      "Unable to place order."
  );
} finally {
  setPlacingOrder(false);
}

};

// ======================================================
// LOADING
// ======================================================
if (loading) {
return (
<section className="min-h-screen bg-gray-50 py-20 px-4">
<div className="max-w-6xl mx-auto text-center">
<p className="text-xl text-gray-600">
Loading Checkout...
</p>
</div>
</section>
);
}

// ======================================================
// EMPTY CART
// ======================================================
if (!cart?.products?.length) {
return (
<section className="min-h-screen bg-gray-50 py-20 px-4">
<div className="max-w-5xl mx-auto text-center">
<h1 className="text-4xl font-bold mb-4">
Checkout
</h1>

      <p className="text-gray-500 mb-8">
        Your cart is empty.
      </p>

      <button
        onClick={() => navigate("/shop")}
        className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
      >
        Continue Shopping
      </button>
    </div>
  </section>
);

}

// ======================================================
// MAIN CHECKOUT
// ======================================================
return (
<section className="min-h-screen bg-gray-50 py-14 sm:py-20 px-4 sm:px-6">
<div className="max-w-7xl mx-auto">

    {/* PAGE HEADER */}
    <div className="mb-10">
      <h1 className="text-3xl sm:text-4xl font-bold">
        Checkout
      </h1>

      <p className="text-gray-500 mt-2">
        Complete your order securely.
      </p>
    </div>

    {/* ERROR */}
    {error && (
      <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl">
        {error}
      </div>
    )}

    {/* SUCCESS */}
    {success && (
      <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl">
        {success}
      </div>
    )}

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* ==================================================
          LEFT SIDE
      ================================================== */}
      <div className="lg:col-span-2 space-y-8">

        {/* SHIPPING ADDRESS */}
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-2xl font-bold">
                Shipping Address
              </h2>

              <p className="text-gray-500 mt-1">
                Select where you want your order delivered.
              </p>
            </div>

            <button
              onClick={() => navigate("/addresses")}
              className="border border-gray-300 px-5 py-2.5 rounded-full hover:bg-gray-50 transition"
            >
              Manage Addresses
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="border border-dashed border-gray-300 rounded-xl p-8 text-center">

              <p className="text-gray-500 mb-5">
                No saved address found.
              </p>

              <button
                onClick={() => navigate("/addresses")}
                className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition"
              >
                Add Address
              </button>

            </div>
          ) : (
            <div className="space-y-4">

              {addresses.map((address) => (
                <label
                  key={address._id}
                  className={`block border rounded-xl p-5 cursor-pointer transition ${
                    selectedAddress === address._id
                      ? "border-black bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >

                  <div className="flex gap-4">

                    <input
                      type="radio"
                      name="shippingAddress"
                      value={address._id}
                      checked={
                        selectedAddress === address._id
                      }
                      onChange={(e) =>
                        setSelectedAddress(e.target.value)
                      }
                      className="mt-1"
                    />

                    <div className="flex-1">

                      <div className="flex flex-wrap items-center gap-3">

                        <h3 className="font-semibold text-lg">
                          {address.fullName}
                        </h3>

                        {address.isDefault && (
                          <span className="text-xs bg-black text-white px-3 py-1 rounded-full">
                            Default
                          </span>
                        )}

                      </div>

                      <p className="text-gray-600 mt-2">
                        {address.address}
                      </p>

                      <p className="text-gray-600">
                        {address.city},{" "}
                        {address.postalCode}
                      </p>

                      <p className="text-gray-600">
                        {address.country}
                      </p>

                      <p className="text-gray-600 mt-1">
                        {address.phone}
                      </p>

                    </div>
                  </div>
                </label>
              ))}

            </div>
          )}
        </div>

        {/* PAYMENT METHOD */}
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

          <h2 className="text-2xl font-bold">
            Payment Method
          </h2>

          <p className="text-gray-500 mt-1 mb-6">
            Choose your preferred payment method.
          </p>

          <div className="space-y-4">

            {/* COD */}
            <label
              className={`block border rounded-xl p-5 cursor-pointer transition ${
                paymentMethod === "COD"
                  ? "border-black bg-gray-50"
                  : "border-gray-200"
              }`}
            >

              <div className="flex gap-4">

                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                  className="mt-1"
                />

                <div>
                  <h3 className="font-semibold">
                    Cash on Delivery
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Pay when your order is delivered.
                  </p>
                </div>

              </div>
            </label>

            {/* ONLINE */}
            <label
              className={`block border rounded-xl p-5 cursor-pointer transition ${
                paymentMethod === "Online"
                  ? "border-black bg-gray-50"
                  : "border-gray-200"
              }`}
            >

              <div className="flex gap-4">

                <input
                  type="radio"
                  name="paymentMethod"
                  value="Online"
                  checked={paymentMethod === "Online"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                  className="mt-1"
                />

                <div>
                  <h3 className="font-semibold">
                    Online Payment
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Pay securely using online payment.
                  </p>
                </div>

              </div>
            </label>

          </div>
        </div>

      </div>

      {/* ==================================================
          RIGHT SIDE - ORDER SUMMARY
      ================================================== */}
      <div className="lg:col-span-1">

        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 lg:sticky lg:top-24">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {/* PRODUCTS */}
          <div className="space-y-5">

            {cart.products.map((item) => {

              const product = item.product;

              if (!product) {
                return null;
              }

              const itemTotal =
                Number(product.price || 0) *
                Number(item.quantity || 0);

              return (
                <div
                  key={product._id}
                  className="flex gap-4"
                >

                  <img
                    src={
                      product.image ||
                      "https://via.placeholder.com/100"
                    }
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />

                  <div className="flex-1">

                    <h3 className="font-semibold">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Qty: {item.quantity}
                    </p>

                    <p className="font-semibold mt-1">
                      ${itemTotal.toFixed(2)}
                    </p>

                  </div>
                </div>
              );
            })}

          </div>

          {/* COUPON */}
          <div className="border-t mt-6 pt-6">

            <h3 className="font-semibold mb-3">
              Have a coupon?
            </h3>

            <div className="flex gap-2">

              <input
                type="text"
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(
                    e.target.value.toUpperCase()
                  );
                  setCouponMessage("");
                  setDiscount(0);
                }}
                placeholder="Coupon code"
                className="flex-1 min-w-0 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
              />

              <button
                onClick={applyCoupon}
                disabled={couponLoading}
                className="bg-black text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
              >
                {couponLoading ? "..." : "Apply"}
              </button>

            </div>

            {couponMessage && (
              <p className="text-sm mt-3 text-gray-600">
                {couponMessage}
              </p>
            )}

          </div>

          {/* PRICE SUMMARY */}
          <div className="border-t mt-6 pt-6 space-y-4">

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>

              <span>
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>

              <span>
                {shipping === 0
                  ? "Free"
                  : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>

                <span>
                  -${discount.toFixed(2)}
                </span>
              </div>
            )}

            <div className="border-t pt-5 flex justify-between text-xl font-bold">

              <span>Total</span>

              <span>
                ${finalTotal.toFixed(2)}
              </span>

            </div>

          </div>

          {/* PLACE ORDER */}
          <button
            onClick={placeOrder}
            disabled={
              placingOrder ||
              addresses.length === 0 ||
              !selectedAddress
            }
            className="w-full mt-7 bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {placingOrder
              ? "Processing..."
              : "Place Order"}
          </button>

          <button
            onClick={() => navigate("/cart")}
            className="w-full mt-3 border border-gray-300 py-4 rounded-full font-semibold hover:bg-gray-50 transition"
          >
            Back to Cart
          </button>

          <p className="text-xs text-gray-400 text-center mt-5">
            Your order information is securely processed.
          </p>

        </div>
      </div>

    </div>
  </div>
</section>

);
};

export default Checkout;