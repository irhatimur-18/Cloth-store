import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import AdminSidebar from "../admin/AdminSidebar";
import AdminNavbar from "../admin/AdminNavbar";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
    orderStats: {
      pending: 0,
      processing: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
    },
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = async (isRefresh = false) => {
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

      const { data } = await API.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data?.success && data?.dashboard) {
        setStats((previous) => ({
          ...previous,
          ...data.dashboard,
          orderStats: {
            ...previous.orderStats,
            ...(data.dashboard.orderStats || {}),
          },
        }));
      } else {
        setError(
          data?.message ||
            "Unable to load dashboard statistics. Please try again."
        );
      }
    } catch (err) {
      console.error("Dashboard Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard statistics. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const orderStats = stats.orderStats || {};

  const totalStatusOrders = useMemo(() => {
    return Object.values(orderStats).reduce(
      (total, value) => total + Number(value || 0),
      0
    );
  }, [orderStats]);

  const formatNumber = (value) => {
    return Number(value || 0).toLocaleString();
  };

  const formatRevenue = (value) => {
    return `Rs. ${Number(value || 0).toLocaleString()}`;
  };

  const getPercentage = (value) => {
    if (!totalStatusOrders) {
      return 0;
    }

    return Math.round(
      (Number(value || 0) / totalStatusOrders) * 100
    );
  };

  const statCards = [
    {
      label: "Customers",
      eyebrow: "Audience",
      value: formatNumber(stats.totalUsers),
      description: "Registered customers",
      mark: "01",
      href: "/admin/users",
    },
    {
      label: "Orders",
      eyebrow: "Commerce",
      value: formatNumber(stats.totalOrders),
      description: "Orders placed",
      mark: "02",
      href: "/admin/orders",
    },
    {
      label: "Collection",
      eyebrow: "Inventory",
      value: formatNumber(stats.totalProducts),
      description: "Products in collection",
      mark: "03",
      href: "/admin/products",
    },
  ];

  const statusCards = [
    {
      label: "Pending",
      value: orderStats.pending,
      description: "Awaiting processing",
      accent: "bg-amber-500",
      soft: "bg-amber-50",
      text: "text-amber-700",
    },
    {
      label: "Processing",
      value: orderStats.processing,
      description: "Currently processing",
      accent: "bg-blue-500",
      soft: "bg-blue-50",
      text: "text-blue-700",
    },
    {
      label: "Shipped",
      value: orderStats.shipped,
      description: "On the way",
      accent: "bg-violet-500",
      soft: "bg-violet-50",
      text: "text-violet-700",
    },
    {
      label: "Delivered",
      value: orderStats.delivered,
      description: "Successfully delivered",
      accent: "bg-emerald-500",
      soft: "bg-emerald-50",
      text: "text-emerald-700",
    },
    {
      label: "Cancelled",
      value: orderStats.cancelled,
      description: "Cancelled orders",
      accent: "bg-red-500",
      soft: "bg-red-50",
      text: "text-red-700",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f3f0] flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminNavbar />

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
                  <span>Overview</span>
                </div>

                <div className="flex items-end gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium mb-2">
                      Store Management
                    </p>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.04em] text-gray-950">
                      Dashboard
                    </h1>
                  </div>

                  <span className="hidden sm:block mb-2 w-2 h-2 rounded-full bg-gray-950" />
                </div>

                <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-2xl leading-7">
                  A refined overview of your customers, collection,
                  commerce and fulfilment performance.
                </p>
              </div>

              <button
                type="button"
                onClick={() => fetchDashboard(true)}
                disabled={loading || refreshing}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <span
                  className={refreshing ? "animate-spin text-lg" : "text-lg"}
                >
                  ↻
                </span>

                {refreshing ? "Refreshing..." : "Refresh Studio"}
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
                  onClick={() => fetchDashboard()}
                  className="self-start sm:self-auto text-sm font-semibold text-red-700 underline underline-offset-4"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] gap-4">
                <div className="h-64 bg-gray-950 rounded-[30px] animate-pulse" />

                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-64 bg-white rounded-[30px] border border-gray-100 animate-pulse"
                  />
                ))}
              </div>

              <div className="h-72 bg-white rounded-[30px] border border-gray-100 animate-pulse" />

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="h-40 bg-white rounded-[26px] border border-gray-100 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Premium Stats */}
              <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] gap-4">
                {/* Revenue Hero */}
                <Link
                  to="/admin/orders"
                  className="group relative overflow-hidden min-h-[260px] rounded-[30px] bg-gray-950 text-white p-6 sm:p-8 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full border border-white/10" />
                  <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full border border-white/10" />

                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-white/45 font-semibold">
                          Financial Overview
                        </p>

                        <p className="mt-2 text-sm text-white/70">
                          Gross Store Revenue
                        </p>
                      </div>

                      <span className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/60 group-hover:bg-white group-hover:text-gray-950 transition">
                        ↗
                      </span>
                    </div>

                    <div className="mt-10">
                      <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                        Total Revenue
                      </p>

                      <p className="mt-3 text-4xl sm:text-5xl lg:text-[3.4rem] font-light tracking-[-0.04em] break-words">
                        {formatRevenue(stats.totalRevenue)}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs text-white/45">
                        Current store performance
                      </span>

                      <span className="text-xs font-semibold text-white/70 group-hover:text-white transition">
                        View Orders →
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Customer Card */}
                {statCards.slice(0, 1).map((card) => (
                  <Link
                    key={card.label}
                    to={card.href}
                    className="group relative overflow-hidden min-h-[260px] rounded-[30px] bg-[#e7e1d6] border border-black/5 p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] tracking-[0.25em] uppercase text-gray-500 font-semibold">
                        {card.eyebrow}
                      </span>

                      <span className="text-xs font-semibold text-gray-400">
                        {card.mark}
                      </span>
                    </div>

                    <div className="mt-12">
                      <p className="text-sm text-gray-500">
                        {card.label}
                      </p>

                      <p className="mt-2 text-5xl font-light tracking-[-0.05em] text-gray-950">
                        {card.value}
                      </p>

                      <p className="mt-3 text-xs text-gray-500">
                        {card.description}
                      </p>
                    </div>

                    <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/70 flex items-center justify-center text-gray-500 group-hover:bg-gray-950 group-hover:text-white transition">
                      →
                    </div>
                  </Link>
                ))}

                {/* Orders + Products */}
                <div className="grid grid-rows-2 gap-4">
                  {statCards.slice(1).map((card) => (
                    <Link
                      key={card.label}
                      to={card.href}
                      className="group bg-white border border-gray-100 rounded-[26px] p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                            {card.eyebrow}
                          </p>

                          <p className="mt-2 text-sm font-medium text-gray-500">
                            {card.label}
                          </p>
                        </div>

                        <span className="text-xs font-semibold text-gray-300">
                          {card.mark}
                        </span>
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-3xl sm:text-4xl font-light tracking-tight text-gray-950">
                            {card.value}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {card.description}
                          </p>
                        </div>

                        <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-gray-950 group-hover:text-white transition">
                          →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Order Analytics */}
              <section className="mt-6 bg-white border border-gray-100 rounded-[30px] shadow-sm p-5 sm:p-7 lg:p-8">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-semibold">
                      Commerce Intelligence
                    </p>

                    <h2 className="mt-2 text-2xl sm:text-3xl font-light tracking-tight text-gray-950">
                      Order Overview
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      A live view of your current fulfilment distribution.
                    </p>
                  </div>

                  <div className="flex items-end gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Total Orders
                      </p>

                      <p className="mt-1 text-3xl font-light text-gray-950">
                        {formatNumber(totalStatusOrders)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="h-4 w-full rounded-full bg-gray-100 overflow-hidden flex">
                    {statusCards.map((status) => {
                      const percentage = getPercentage(status.value);

                      return percentage > 0 ? (
                        <div
                          key={status.label}
                          className={`${status.accent} h-full transition-all duration-700`}
                          style={{
                            width: `${percentage}%`,
                          }}
                          title={`${status.label}: ${percentage}%`}
                        />
                      ) : null;
                    })}
                  </div>

                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                    {statusCards.map((status) => (
                      <div key={status.label}>
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${status.accent}`}
                          />

                          <span className="text-xs font-semibold text-gray-500">
                            {status.label}
                          </span>
                        </div>

                        <p className="mt-2 text-xl font-semibold text-gray-950">
                          {formatNumber(status.value)}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {getPercentage(status.value)}% of orders
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Fulfilment */}
              <section className="mt-8">
                <div className="mb-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-semibold">
                    Fulfilment
                  </p>

                  <h2 className="mt-2 text-2xl sm:text-3xl font-light tracking-tight text-gray-950">
                    Order Status
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {statusCards.map((status, index) => (
                    <div
                      key={status.label}
                      className={`relative overflow-hidden rounded-[26px] bg-white border border-gray-100 p-5 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300`}
                    >
                      <div
                        className={`absolute top-0 left-0 w-full h-1 ${status.accent}`}
                      />

                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                          0{index + 1}
                        </span>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${status.soft} ${status.text}`}
                        >
                          {getPercentage(status.value)}%
                        </span>
                      </div>

                      <div className="mt-8">
                        <p className="text-sm font-semibold text-gray-700">
                          {status.label}
                        </p>

                        <p className="mt-1 text-3xl font-light tracking-tight text-gray-950">
                          {formatNumber(status.value)}
                        </p>

                        <p className="mt-2 text-xs text-gray-400">
                          {status.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Quick Actions */}
              <section className="mt-10">
                <div className="mb-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-semibold">
                    Private Workspace
                  </p>

                  <h2 className="mt-2 text-2xl sm:text-3xl font-light tracking-tight text-gray-950">
                    Quick Actions
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <Link
                    to="/admin/products/add"
                    className="group rounded-[26px] bg-gray-950 text-white p-6 hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                        Create
                      </span>

                      <span className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>

                    <div className="mt-12">
                      <h3 className="text-lg font-semibold">
                        Add Product
                      </h3>

                      <p className="mt-2 text-sm text-white/50 leading-6">
                        Introduce a new piece to your collection.
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/admin/products"
                    className="group rounded-[26px] bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                        Inventory
                      </span>

                      <span className="text-gray-300 group-hover:text-gray-950 group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>

                    <div className="mt-12">
                      <h3 className="text-lg font-semibold text-gray-950">
                        Manage Products
                      </h3>

                      <p className="mt-2 text-sm text-gray-500 leading-6">
                        Review, update and curate your collection.
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/admin/reviews"
                    className="group rounded-[26px] bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                        Community
                      </span>

                      <span className="text-gray-300 group-hover:text-gray-950 group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>

                    <div className="mt-12">
                      <h3 className="text-lg font-semibold text-gray-950">
                        Customer Reviews
                      </h3>

                      <p className="mt-2 text-sm text-gray-500 leading-6">
                        Monitor the voice of your customers.
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/admin/orders"
                    className="group rounded-[26px] bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                        Commerce
                      </span>

                      <span className="text-gray-300 group-hover:text-gray-950 group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>

                    <div className="mt-12">
                      <h3 className="text-lg font-semibold text-gray-950">
                        Manage Orders
                      </h3>

                      <p className="mt-2 text-sm text-gray-500 leading-6">
                        Track and manage your customer orders.
                      </p>
                    </div>
                  </Link>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;