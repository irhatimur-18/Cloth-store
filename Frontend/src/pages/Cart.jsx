import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  // ======================================================
  // GET CART
  // ======================================================
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/cart");

      console.log("CART RESPONSE:", response.data);

      setCart(response.data.cart || { products: [] });
    } catch (error) {
      console.error("Cart Fetch Error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load cart"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // LOAD CART
  // ======================================================
  useEffect(() => {
    fetchCart();
  }, []);

  // ======================================================
  // UPDATE QUANTITY
  // ======================================================
  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) {
      return;
    }

    try {
      setUpdatingId(productId);
      setError("");

      console.log("Updating Product ID:", productId);
      console.log("New Quantity:", newQuantity);

      const response = await API.put("/cart/update", {
        productId,
        quantity: newQuantity,
      });

      console.log(
        "UPDATE CART RESPONSE:",
        response.data
      );

      setCart(response.data.cart);
    } catch (error) {
      console.error("Update Cart Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to update cart"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // ======================================================
  // REMOVE PRODUCT
  // ======================================================
  const removeProduct = async (productId) => {
    try {
      setRemovingId(productId);
      setError("");

      console.log("Removing Product ID:", productId);

      const response = await API.delete("/cart/remove", {
        data: {
          productId,
        },
      });

      console.log(
        "REMOVE CART RESPONSE:",
        response.data
      );

      setCart(response.data.cart || { products: [] });
    } catch (error) {
      console.error("Remove Cart Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to remove product"
      );
    } finally {
      setRemovingId(null);
    }
  };

  // ======================================================
  // CALCULATE TOTAL
  // ======================================================
  const total = (cart?.products || []).reduce(
    (sum, item) => {
      const product = item.product;

      if (!product) {
        return sum;
      }

      return (
        sum +
        Number(product.price || 0) *
          Number(item.quantity || 0)
      );
    },
    0
  );

  // ======================================================
  // LOADING
  // ======================================================
  if (loading) {
    return (
      <section className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xl text-gray-600">
            Loading Cart...
          </p>
        </div>
      </section>
    );
  }

  // ======================================================
  // ERROR
  // ======================================================
  if (error && !cart) {
    return (
      <section className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-red-600 mb-6">
            {error}
          </p>

          <button
            onClick={fetchCart}
            className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  // ======================================================
  // EMPTY CART
  // ======================================================
  if (!cart?.products?.length) {
    return (
      <section className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-3xl sm:text-4xl font-bold mb-10">
            Shopping Cart
          </h1>

          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">

            <h2 className="text-2xl font-semibold mb-3">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mb-7">
              Add some products to your cart and come back here.
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="bg-black text-white px-7 py-3 rounded-full hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>

          </div>
        </div>
      </section>
    );
  }

  // ======================================================
  // CART UI
  // ======================================================
  return (
    <section className="min-h-screen bg-gray-50 py-16 sm:py-20 px-4 sm:px-6">

      <div className="max-w-6xl mx-auto">

        {/* PAGE TITLE */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 text-red-600 px-5 py-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ==================================================
              CART PRODUCTS
          ================================================== */}
          <div className="lg:col-span-2 space-y-5">

            {cart.products.map((item) => {
              const product = item.product;

              if (!product) {
                return null;
              }

              const productId = product._id;

              const itemTotal =
                Number(product.price || 0) *
                Number(item.quantity || 0);

              return (
                <div
                  key={productId}
                  className="bg-white rounded-2xl shadow-sm p-4 sm:p-6"
                >

                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* PRODUCT IMAGE */}
                    <img
                      src={
                        product.image ||
                        "https://via.placeholder.com/300"
                      }
                      alt={product.name}
                      className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-xl"
                    />

                    {/* PRODUCT DETAILS */}
                    <div className="flex-1">

                      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">

                        <div>

                          <h2 className="text-xl font-semibold">
                            {product.name}
                          </h2>

                          <p className="text-gray-500 mt-1">
                            ${Number(product.price || 0).toFixed(2)}
                          </p>

                        </div>

                        <p className="font-bold text-lg">
                          ${itemTotal.toFixed(2)}
                        </p>

                      </div>

                      {/* QUANTITY + REMOVE */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-6">

                        {/* QUANTITY */}
                        <div className="flex items-center border rounded-full overflow-hidden">

                          <button
                            onClick={() =>
                              updateQuantity(
                                productId,
                                item.quantity - 1
                              )
                            }
                            disabled={
                              item.quantity <= 1 ||
                              updatingId === productId
                            }
                            className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            −
                          </button>

                          <span className="w-12 text-center font-semibold">
                            {updatingId === productId
                              ? "..."
                              : item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                productId,
                                item.quantity + 1
                              )
                            }
                            disabled={
                              updatingId === productId ||
                              item.quantity >=
                                Number(product.stock || 0)
                            }
                            className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            +
                          </button>

                        </div>

                        {/* REMOVE */}
                        <button
                          onClick={() =>
                            removeProduct(productId)
                          }
                          disabled={
                            removingId === productId
                          }
                          className="text-red-600 font-medium hover:text-red-800 transition"
                        >
                          {removingId === productId
                            ? "Removing..."
                            : "Remove"}
                        </button>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* ==================================================
              ORDER SUMMARY
          ================================================== */}
          <div className="lg:col-span-1">

            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-600 mb-4">
                <span>Subtotal</span>

                <span>
                  ${total.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-gray-600 mb-4">
                <span>Shipping</span>

                <span>
                  Free
                </span>
              </div>

              <div className="border-t pt-5 flex justify-between text-xl font-bold">

                <span>
                  Total
                </span>

                <span>
                  ${total.toFixed(2)}
                </span>

              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-7 bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate("/shop")}
                className="w-full mt-3 border border-gray-300 py-4 rounded-full font-semibold hover:bg-gray-50 transition"
              >
                Continue Shopping
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Cart;