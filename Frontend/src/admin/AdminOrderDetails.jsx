import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

const STATUS_STEPS = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
];

const AdminOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError(
          "Admin authentication token not found. Please login again."
        );
        return;
      }

      const { data } = await API.get(`/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data?.success) {
        setOrder(data.order);
      } else {
        setError(
          data?.message || "Unable to load order details."
        );
      }
    } catch (err) {
      console.error("Admin Order Details Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load order details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const updateStatus = async (newStatus) => {
    if (!newStatus || newStatus === order?.status) {
      return;
    }

    try {
      setUpdating(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError(
          "Admin authentication token not found. Please login again."
        );
        return;
      }

      const { data } = await API.put(
        `/admin/orders/${id}/status`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data?.success) {
        setOrder(data.order);
      } else {
        setError(
          data?.message || "Failed to update order status."
        );
      }
    } catch (err) {
      console.error("Admin Update Order Status Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update order status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const moveToNextStatus = () => {
    if (!order || order.status === "Cancelled") {
      return;
    }

    const currentIndex = STATUS_STEPS.indexOf(order.status);

    if (
      currentIndex >= 0 &&
      currentIndex < STATUS_STEPS.length - 1
    ) {
      updateStatus(STATUS_STEPS[currentIndex + 1]);
    }
  };

  const formatCurrency = (value) => {
    return `Rs. ${Number(value || 0).toLocaleString()}`;
  };

  const formatDateTime = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-100";

      case "Processing":
        return "bg-blue-50 text-blue-700 border-blue-100";

      case "Shipped":
        return "bg-violet-50 text-violet-700 border-violet-100";

      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";

      case "Cancelled":
        return "bg-red-50 text-red-700 border-red-100";

      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getPaymentStatusClasses = (status) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700";

      case "Failed":
        return "bg-red-50 text-red-700";

      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  const getProductImage = (product) => {
    if (!product) return null;

    if (
      Array.isArray(product.images) &&
      product.images.length > 0
    ) {
      return product.images[0];
    }

    if (product.image) {
      return product.image;
    }

    return null;
  };

  const getStatusStep = (status) => {
    return STATUS_STEPS.indexOf(status);
  };

  const currentStep = getStatusStep(order?.status);

  const nextStatus =
    order && order.status !== "Cancelled"
      ? STATUS_STEPS[currentStep + 1]
      : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f3f0]">
        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-40 bg-gray-200 rounded-lg" />
            <div className="h-20 w-full bg-gray-200 rounded-[28px]" />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 h-96 bg-gray-200 rounded-[28px]" />
              <div className="h-96 bg-gray-200 rounded-[28px]" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="min-h-screen bg-[#f4f3f0]">
        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">
          <div className="max-w-2xl mx-auto mt-10 bg-white border border-red-100 rounded-[28px] p-8 text-center shadow-sm">
            <div className="mx-auto w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl">
              !
            </div>

            <h1 className="mt-5 text-2xl font-semibold text-gray-950">
              Unable to Load Order
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              {error}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={fetchOrder}
                className="px-6 py-3 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/orders")}
                className="px-6 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm font-semibold hover:bg-gray-50 transition"
              >
                Back to Orders
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="min-h-screen bg-[#f4f3f0]">
      <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

        {/* Header */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <Link
                to="/admin/orders"
                className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-gray-950 transition"
              >
                <span>←</span>
                Back to Orders
              </Link>

              <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gray-400 font-semibold mt-5 mb-4">
                <span>Clothify</span>
                <span>/</span>
                <span>Private Studio</span>
                <span>/</span>
                <span>Orders</span>
                <span>/</span>
                <span>Details</span>
              </div>

              <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium mb-2">
                Order Management
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.04em] text-gray-950 break-all">
                #{order._id.slice(-8).toUpperCase()}
              </h1>

              <p className="mt-3 text-sm text-gray-500">
                Placed on {formatDateTime(order.createdAt)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={fetchOrder}
                disabled={loading || updating}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-gray-200 bg-white text-gray-800 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
              >
                ↻
                Refresh
              </button>

              <div
                className={`inline-flex items-center justify-center px-5 py-3 rounded-full border text-sm font-semibold ${getStatusClasses(
                  order.status
                )}`}
              >
                {order.status}
              </div>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-600">
              {error}
            </p>
          </div>
        )}

        {/* Order Summary */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-950 text-white rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-semibold">
              Order Total
            </p>

            <p className="mt-4 text-3xl font-light">
              {formatCurrency(order.finalTotal)}
            </p>

            <p className="mt-2 text-xs text-white/45">
              Final amount
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-[26px] p-6 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
              Items
            </p>

            <p className="mt-4 text-3xl font-light text-gray-950">
              {order.products?.length || 0}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Product items
            </p>
          </div>

          <div className="bg-[#e7e1d6] rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold">
              Payment
            </p>

            <p className="mt-4 text-xl font-semibold text-gray-950">
              {order.paymentMethod || "COD"}
            </p>

            <span
              className={`inline-flex mt-2 px-3 py-1 rounded-full text-[10px] font-semibold ${getPaymentStatusClasses(
                order.paymentStatus
              )}`}
            >
              {order.paymentStatus || "Pending"}
            </span>
          </div>

          <div className="bg-white border border-gray-100 rounded-[26px] p-6 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
              Coupon
            </p>

            <p className="mt-4 text-xl font-semibold text-gray-950">
              {order.coupon || "No coupon"}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {order.discount > 0
                ? `${formatCurrency(order.discount)} saved`
                : "No discount applied"}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.8fr)] gap-6">

          {/* Left */}
          <div className="space-y-6">

            {/* Customer */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                    Customer
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-gray-950">
                    Customer Information
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-semibold">
                  {(order.user?.name || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    Name
                  </p>

                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    {order.user?.name || "Unknown Customer"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    Email
                  </p>

                  <p className="mt-2 text-sm font-semibold text-gray-900 break-all">
                    {order.user?.email || "No email"}
                  </p>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm overflow-hidden">
              <div className="p-5 sm:p-7 border-b border-gray-100">
                <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                  Order Contents
                </p>

                <h2 className="mt-2 text-xl font-semibold text-gray-950">
                  Products
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {order.products?.map((item, index) => {
                  const image = getProductImage(item.product);

                  return (
                    <div
                      key={`${item.product?._id || item.name}-${index}`}
                      className="p-5 sm:p-7"
                    >
                      <div className="flex gap-4 sm:gap-5">
                        <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                          {image ? (
                            <img
                              src={image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                              No image
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                            <div>
                              <h3 className="text-sm sm:text-base font-semibold text-gray-950">
                                {item.name}
                              </h3>

                              <p className="mt-1 text-xs text-gray-400">
                                Product ID:{" "}
                                {item.product?._id || "Unavailable"}
                              </p>
                            </div>

                            <p className="text-base font-semibold text-gray-950">
                              {formatCurrency(
                                item.price * item.quantity
                              )}
                            </p>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <span className="px-3 py-1.5 rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                              Qty: {item.quantity}
                            </span>

                            <span className="px-3 py-1.5 rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                              {formatCurrency(item.price)} each
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                Delivery
              </p>

              <h2 className="mt-2 text-xl font-semibold text-gray-950">
                Shipping Address
              </h2>

              <div className="mt-6 rounded-2xl bg-gray-50 p-5">
                <p className="font-semibold text-gray-950">
                  {order.shippingAddress?.fullName || "—"}
                </p>

                <p className="mt-3 text-sm text-gray-600 leading-7">
                  {order.shippingAddress?.address || "—"}
                  <br />

                  {order.shippingAddress?.city || "—"}
                  {order.shippingAddress?.postalCode
                    ? `, ${order.shippingAddress.postalCode}`
                    : ""}
                  <br />

                  {order.shippingAddress?.country || "—"}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-400 uppercase tracking-[0.15em] font-semibold">
                    Phone
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {order.shippingAddress?.phone || "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <aside className="space-y-6">

            {/* Status Control */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                Fulfilment
              </p>

              <h2 className="mt-2 text-xl font-semibold text-gray-950">
                Update Status
              </h2>

              <div className="mt-6">
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateStatus(e.target.value)
                  }
                  disabled={updating}
                  className={`w-full px-4 py-3.5 rounded-xl border text-sm font-semibold outline-none ${getStatusClasses(
                    order.status
                  )} disabled:opacity-60`}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">
                    Processing
                  </option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">
                    Delivered
                  </option>
                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </div>

              {nextStatus && (
                <button
                  type="button"
                  onClick={moveToNextStatus}
                  disabled={updating}
                  className="mt-4 w-full px-5 py-3.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {updating
                    ? "Updating..."
                    : `Move to ${nextStatus}`}
                </button>
              )}

              {order.status === "Delivered" && (
                <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3">
                  <p className="text-sm font-semibold text-emerald-700">
                    Order delivered successfully
                  </p>
                </div>
              )}

              {order.status === "Cancelled" && (
                <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3">
                  <p className="text-sm font-semibold text-red-700">
                    This order has been cancelled
                  </p>
                </div>
              )}

              {updating && (
                <p className="mt-3 text-xs text-gray-400">
                  Updating order status...
                </p>
              )}
            </div>

            {/* Timeline */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                Fulfilment Journey
              </p>

              <h2 className="mt-2 text-xl font-semibold text-gray-950">
                Order Timeline
              </h2>

              <div className="mt-7">
                {STATUS_STEPS.map((step, index) => {
                  const completed =
                    order.status !== "Cancelled" &&
                    index <= currentStep;

                  const isCurrent =
                    order.status === step;

                  return (
                    <div
                      key={step}
                      className="relative flex gap-4 pb-8 last:pb-0"
                    >
                      {index < STATUS_STEPS.length - 1 && (
                        <div
                          className={`absolute left-[11px] top-7 w-px h-full ${
                            order.status !== "Cancelled" &&
                            index < currentStep
                              ? "bg-gray-950"
                              : "bg-gray-200"
                          }`}
                        />
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(step)
                        }
                        disabled={updating}
                        aria-label={`Set order status to ${step}`}
                        className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                          completed
                            ? "bg-gray-950 text-white"
                            : "bg-gray-100 text-gray-400"
                        } ${
                          updating
                            ? "cursor-not-allowed"
                            : "cursor-pointer hover:scale-110"
                        }`}
                      >
                        {completed ? "✓" : ""}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(step)
                        }
                        disabled={updating}
                        className="text-left min-w-0"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              completed
                                ? "text-gray-950"
                                : "text-gray-400"
                            }`}
                          >
                            {step}
                          </p>

                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-gray-950 text-white text-[9px] uppercase tracking-wider font-semibold">
                              Current
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-gray-400">
                          {step === "Pending"
                            ? "Order received"
                            : step === "Processing"
                            ? "Order is being prepared"
                            : step === "Shipped"
                            ? "Order dispatched"
                            : "Order delivered"}
                        </p>
                      </button>
                    </div>
                  );
                })}

                {order.status === "Cancelled" && (
                  <div className="mt-5 pt-5 border-t border-red-100">
                    <div className="flex gap-4">
                      <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0">
                        ×
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-red-600">
                          Cancelled
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          This order has been cancelled.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-gray-950 text-white rounded-[28px] p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-semibold">
                Payment
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Payment Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-white/50">
                    Method
                  </span>

                  <span className="font-semibold">
                    {order.paymentMethod || "COD"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-white/50">
                    Status
                  </span>

                  <span className="font-semibold">
                    {order.paymentStatus || "Pending"}
                  </span>
                </div>

                {order.paymentDetails?.transactionId && (
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-white/40">
                      Transaction ID
                    </p>

                    <p className="mt-2 text-xs font-medium break-all text-white/80">
                      {order.paymentDetails.transactionId}
                    </p>
                  </div>
                )}

                {order.paymentDetails?.paymentGateway && (
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-white/50">
                      Gateway
                    </span>

                    <span className="font-semibold">
                      {order.paymentDetails.paymentGateway}
                    </span>
                  </div>
                )}

                {order.paymentDetails?.paidAt && (
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-white/50">
                      Paid At
                    </span>

                    <span className="font-semibold text-right">
                      {formatDateTime(
                        order.paymentDetails.paidAt
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                Financials
              </p>

              <h2 className="mt-2 text-xl font-semibold text-gray-950">
                Price Breakdown
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-500">
                    Original Total
                  </span>

                  <span className="font-semibold text-gray-900">
                    {formatCurrency(order.originalTotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-500">
                    Discount
                  </span>

                  <span className="font-semibold text-emerald-600">
                    - {formatCurrency(order.discount)}
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between gap-4">
                  <span className="font-semibold text-gray-950">
                    Final Total
                  </span>

                  <span className="text-xl font-semibold text-gray-950">
                    {formatCurrency(order.finalTotal)}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* Footer Action */}
        <section className="mt-6">
          <div className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                  Order Reference
                </p>

                <p className="mt-2 text-sm font-medium text-gray-800 break-all">
                  {order._id}
                </p>
              </div>

              <Link
                to="/admin/orders"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
              >
                ← Back to All Orders
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminOrderDetails;