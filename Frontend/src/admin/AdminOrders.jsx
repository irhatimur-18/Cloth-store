import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalOrders: 0,
    limit: 10,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchOrders = async (page = 1, isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Admin authentication token not found. Please login again.");
        return;
      }

      const params = new URLSearchParams();

      params.append("page", page);
      params.append("limit", pagination.limit);

      if (status) {
        params.append("status", status);
      }

      if (search.trim()) {
        params.append("search", search.trim());
      }

      const { data } = await API.get(
        `/admin/orders?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data?.success) {
        setOrders(data.orders || []);

        setPagination(
          data.pagination || {
            currentPage: page,
            totalPages: 1,
            totalOrders: 0,
            limit: 10,
          }
        );
      } else {
        setError(
          data?.message ||
            "Unable to load orders. Please try again."
        );
      }
    } catch (err) {
      console.error("Admin Orders Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders(1);
  }, [status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Admin authentication token not found.");
        return;
      }

      await API.put(
        `/admin/orders/${orderId}/status`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchOrders(pagination.currentPage, true);
    } catch (err) {
      console.error("Update Order Status Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update order status."
      );
    }
  };

  const formatCurrency = (value) => {
    return `Rs. ${Number(value || 0).toLocaleString()}`;
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClasses = (orderStatus) => {
    switch (orderStatus) {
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

  const getPaymentStatusClasses = (paymentStatus) => {
    switch (paymentStatus) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700";

      case "Failed":
        return "bg-red-50 text-red-700";

      case "Pending":
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f3f0]">
      <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

        {/* Header */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

            <div>
              <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gray-400 font-semibold mb-4">
                <span>Clothify</span>
                <span>/</span>
                <span>Private Studio</span>
                <span>/</span>
                <span>Orders</span>
              </div>

              <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium mb-2">
                Commerce Management
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.04em] text-gray-950">
                Orders
              </h1>

              <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-2xl leading-7">
                Review customer orders, monitor payments and manage
                fulfilment status from one place.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                fetchOrders(pagination.currentPage, true)
              }
              disabled={loading || refreshing}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <span
                className={
                  refreshing
                    ? "animate-spin text-lg"
                    : "text-lg"
                }
              >
                ↻
              </span>

              {refreshing ? "Refreshing..." : "Refresh Orders"}
            </button>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-sm font-medium text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  fetchOrders(pagination.currentPage)
                }
                className="self-start sm:self-auto text-sm font-semibold text-red-700 underline underline-offset-4"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Summary */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          <div className="bg-gray-950 text-white rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-semibold">
              Total Orders
            </p>

            <p className="mt-4 text-4xl font-light">
              {pagination.totalOrders.toLocaleString()}
            </p>

            <p className="mt-2 text-xs text-white/45">
              Orders in your store
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-[26px] p-6 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
              Current Page
            </p>

            <p className="mt-4 text-4xl font-light text-gray-950">
              {pagination.currentPage}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Of {pagination.totalPages} pages
            </p>
          </div>

          <div className="bg-[#e7e1d6] rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold">
              Showing
            </p>

            <p className="mt-4 text-4xl font-light text-gray-950">
              {orders.length}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Orders on this page
            </p>
          </div>

        </section>

        {/* Filters */}
        <section className="bg-white border border-gray-100 rounded-[26px] p-4 sm:p-5 shadow-sm mb-6">

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-4">

            {/* Search */}
            <div className="relative">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                Search Customer
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by customer name or email..."
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-950 focus:bg-white transition"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                Order Status
              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm text-gray-900 focus:border-gray-950 focus:bg-white transition"
              >
                <option value="">All Statuses</option>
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

          </div>
        </section>

        {/* Orders */}
        <section className="bg-white border border-gray-100 rounded-[30px] shadow-sm overflow-hidden">

          {loading ? (
            <div className="p-6">
              <div className="space-y-4">

                {[1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="h-24 rounded-2xl bg-gray-100 animate-pulse"
                  />
                ))}

              </div>
            </div>
          ) : orders.length === 0 ? (
            <div className="px-6 py-20 text-center">

              <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                ◎
              </div>

              <h2 className="mt-5 text-xl font-semibold text-gray-950">
                No orders found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or status filter.
              </p>

            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden xl:block overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-gray-50 border-b border-gray-100">

                    <tr>
                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Order
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Customer
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Date
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Items
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Amount
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Payment
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Status
                      </th>

                      <th className="px-6 py-4 text-right text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Action
                      </th>
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {orders.map((order) => (
                      <tr
                        key={order._id}
                        className="hover:bg-gray-50/70 transition"
                      >

                        <td className="px-6 py-5">
                          <p className="font-semibold text-gray-950 text-sm">
                            #{order._id.slice(-8).toUpperCase()}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            {order._id}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="font-semibold text-gray-900 text-sm">
                            {order.user?.name || "Unknown Customer"}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            {order.user?.email || "No email"}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm text-gray-700">
                            {formatDate(order.createdAt)}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-semibold text-gray-900">
                            {order.products?.length || 0}
                          </p>

                          <p className="text-xs text-gray-400">
                            product items
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-semibold text-gray-950">
                            {formatCurrency(order.finalTotal)}
                          </p>

                          {order.discount > 0 && (
                            <p className="text-xs text-emerald-600 mt-1">
                              Discount:{" "}
                              {formatCurrency(order.discount)}
                            </p>
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-medium text-gray-800">
                            {order.paymentMethod || "COD"}
                          </p>

                          <span
                            className={`inline-flex mt-2 px-2.5 py-1 rounded-full text-[10px] font-semibold ${getPaymentStatusClasses(
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus || "Pending"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(
                                order._id,
                                e.target.value
                              )
                            }
                            className={`px-3 py-2 rounded-full border text-xs font-semibold outline-none cursor-pointer ${getStatusClasses(
                              order.status
                            )}`}
                          >
                            <option value="Pending">
                              Pending
                            </option>

                            <option value="Processing">
                              Processing
                            </option>

                            <option value="Shipped">
                              Shipped
                            </option>

                            <option value="Delivered">
                              Delivered
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>
                          </select>
                        </td>

                        <td className="px-6 py-5 text-right">
                          <Link
                            to={`/admin/orders/${order._id}`}
                            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-gray-950 text-white text-xs font-semibold hover:bg-gray-800 transition"
                          >
                            View
                          </Link>
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

              {/* Tablet / Mobile Cards */}
              <div className="xl:hidden divide-y divide-gray-100">

                {orders.map((order) => (
                  <article
                    key={order._id}
                    className="p-5 sm:p-6"
                  >

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Order
                        </p>

                        <h3 className="mt-1 text-lg font-semibold text-gray-950">
                          #{order._id.slice(-8).toUpperCase()}
                        </h3>

                        <p className="mt-1 text-xs text-gray-400 break-all">
                          {order._id}
                        </p>
                      </div>

                      <span
                        className={`self-start px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusClasses(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>

                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Customer
                        </p>

                        <p className="mt-2 text-sm font-semibold text-gray-900">
                          {order.user?.name ||
                            "Unknown Customer"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400 break-all">
                          {order.user?.email || "No email"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Date
                        </p>

                        <p className="mt-2 text-sm font-medium text-gray-800">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Items
                        </p>

                        <p className="mt-2 text-sm font-semibold text-gray-900">
                          {order.products?.length || 0} products
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Total
                        </p>

                        <p className="mt-2 text-lg font-semibold text-gray-950">
                          {formatCurrency(order.finalTotal)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          Payment
                        </p>

                        <p className="mt-2 text-sm font-medium text-gray-800">
                          {order.paymentMethod || "COD"}
                        </p>

                        <span
                          className={`inline-flex mt-2 px-2.5 py-1 rounded-full text-[10px] font-semibold ${getPaymentStatusClasses(
                            order.paymentStatus
                          )}`}
                        >
                          {order.paymentStatus || "Pending"}
                        </span>
                      </div>

                    </div>

                    <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">

                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(
                            order._id,
                            e.target.value
                          )
                        }
                        className={`flex-1 px-4 py-3 rounded-xl border text-sm font-semibold outline-none ${getStatusClasses(
                          order.status
                        )}`}
                      >
                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Processing">
                          Processing
                        </option>

                        <option value="Shipped">
                          Shipped
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                        <option value="Cancelled">
                          Cancelled
                        </option>
                      </select>

                      <Link
                        to={`/admin/orders/${order._id}`}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
                      >
                        View Order
                      </Link>

                    </div>

                  </article>
                ))}

              </div>
            </>
          )}

          {/* Pagination */}
          {!loading && orders.length > 0 && (
            <div className="border-t border-gray-100 px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              <p className="text-xs text-gray-500">
                Page{" "}
                <span className="font-semibold text-gray-900">
                  {pagination.currentPage}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-900">
                  {pagination.totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  disabled={pagination.currentPage <= 1}
                  onClick={() =>
                    fetchOrders(
                      pagination.currentPage - 1
                    )
                  }
                  className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button>

                <button
                  type="button"
                  disabled={
                    pagination.currentPage >=
                    pagination.totalPages
                  }
                  onClick={() =>
                    fetchOrders(
                      pagination.currentPage + 1
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Next
                </button>

              </div>

            </div>
          )}

        </section>

      </main>
    </div>
  );
};

export default AdminOrders;