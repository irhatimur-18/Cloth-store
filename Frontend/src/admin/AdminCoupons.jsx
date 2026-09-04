import { useEffect, useState } from "react";
import API from "../services/api";

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const initialForm = {
    code: "",
    discount: "",
    discountType: "percentage",
    minOrderAmount: "",
    maxDiscount: "",
    expiryDate: "",
    usageLimit: "",
    isActive: true,
  };

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const getToken = () => localStorage.getItem("token");

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        setError("Admin authentication token not found. Please login again.");
        return;
      }

      const { data } = await API.get("/coupons", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data?.success) {
        setCoupons(data.coupons || []);
      } else {
        setError(data?.message || "Unable to load coupons.");
      }
    } catch (err) {
      console.error("Admin Coupons Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load coupons. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const openCreateForm = () => {
    setSuccess("");
    setError("");
    setForm(initialForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (coupon) => {
    setSuccess("");
    setError("");

    setForm({
      code: coupon.code || "",
      discount: coupon.discount ?? "",
      discountType: coupon.discountType || "percentage",
      minOrderAmount: coupon.minOrderAmount ?? "",
      maxDiscount: coupon.maxDiscount ?? "",
      expiryDate: coupon.expiryDate
        ? new Date(coupon.expiryDate).toISOString().split("T")[0]
        : "",
      usageLimit: coupon.usageLimit ?? "",
      isActive: coupon.isActive ?? true,
    });

    setEditingId(coupon._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        setError("Admin authentication token not found.");
        return;
      }

      if (!form.code.trim()) {
        setError("Coupon code is required.");
        return;
      }

      if (!form.discount || Number(form.discount) <= 0) {
        setError("Discount must be greater than 0.");
        return;
      }

      if (!form.expiryDate) {
        setError("Expiry date is required.");
        return;
      }

      const payload = {
        code: form.code.trim().toUpperCase(),
        discount: Number(form.discount),
        discountType: form.discountType,
        minOrderAmount: Number(form.minOrderAmount || 0),
        maxDiscount: Number(form.maxDiscount || 0),
        expiryDate: new Date(
          `${form.expiryDate}T23:59:59`
        ).toISOString(),
        usageLimit: Number(form.usageLimit || 0),
        isActive: form.isActive,
      };

      let response;

      if (editingId) {
        response = await API.put(
          `/coupons/${editingId}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        response = await API.post(
          "/coupons",
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      if (response.data?.success) {
        setSuccess(
          editingId
            ? "Coupon updated successfully."
            : "Coupon created successfully."
        );

        resetForm();
        await fetchCoupons();
      } else {
        setError(
          response.data?.message ||
            "Unable to save coupon."
        );
      }
    } catch (err) {
      console.error("Save Coupon Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to save coupon. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (couponId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this coupon?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(couponId);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        setError("Admin authentication token not found.");
        return;
      }

      const { data } = await API.delete(
        `/coupons/${couponId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data?.success) {
        setSuccess("Coupon deleted successfully.");
        await fetchCoupons();
      } else {
        setError(
          data?.message ||
            "Unable to delete coupon."
        );
      }
    } catch (err) {
      console.error("Delete Coupon Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete coupon."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatCurrency = (value) => {
    return `Rs. ${Number(value || 0).toLocaleString()}`;
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const isExpired = (date) => {
    return date && new Date(date) < new Date();
  };

  const getStatus = (coupon) => {
    if (isExpired(coupon.expiryDate)) {
      return "Expired";
    }

    if (!coupon.isActive) {
      return "Inactive";
    }

    if (
      coupon.usageLimit > 0 &&
      coupon.usedCount >= coupon.usageLimit
    ) {
      return "Limit Reached";
    }

    return "Active";
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";

      case "Expired":
        return "bg-red-50 text-red-700 border-red-100";

      case "Inactive":
        return "bg-gray-100 text-gray-600 border-gray-200";

      case "Limit Reached":
        return "bg-amber-50 text-amber-700 border-amber-100";

      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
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
                <span>Coupons</span>
              </div>

              <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium mb-2">
                Commerce Management
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.04em] text-gray-950">
                Coupons
              </h1>

              <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-2xl leading-7">
                Create, manage and monitor promotional discounts
                for your customers.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
            >
              <span className="text-lg">+</span>
              Create Coupon
            </button>

          </div>
        </section>

        {/* Alerts */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-600">
              {error}
            </p>
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4">
            <p className="text-sm font-medium text-emerald-700">
              {success}
            </p>
          </div>
        )}

        {/* Create / Edit Form */}
        {showForm && (
          <section className="mb-8 bg-white border border-gray-100 rounded-[30px] shadow-sm overflow-hidden">

            <div className="p-5 sm:p-7 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
                  {editingId
                    ? "Coupon Management"
                    : "New Promotion"}
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-gray-950">
                  {editingId
                    ? "Edit Coupon"
                    : "Create Coupon"}
                </h2>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="self-start sm:self-auto px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Close
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {/* Code */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Coupon Code
                  </label>

                  <input
                    type="text"
                    name="code"
                    value={form.code}
                    onChange={handleChange}
                    placeholder="SAVE20"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm uppercase focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

                {/* Discount */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Discount
                  </label>

                  <input
                    type="number"
                    name="discount"
                    min="0"
                    value={form.discount}
                    onChange={handleChange}
                    placeholder="20"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

                {/* Discount Type */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Discount Type
                  </label>

                  <select
                    name="discountType"
                    value={form.discountType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  >
                    <option value="percentage">
                      Percentage
                    </option>

                    <option value="fixed">
                      Fixed Amount
                    </option>
                  </select>
                </div>

                {/* Minimum */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Minimum Order
                  </label>

                  <input
                    type="number"
                    name="minOrderAmount"
                    min="0"
                    value={form.minOrderAmount}
                    onChange={handleChange}
                    placeholder="1000"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

                {/* Maximum */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Maximum Discount
                  </label>

                  <input
                    type="number"
                    name="maxDiscount"
                    min="0"
                    value={form.maxDiscount}
                    onChange={handleChange}
                    placeholder="500"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

                {/* Usage */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Usage Limit
                  </label>

                  <input
                    type="number"
                    name="usageLimit"
                    min="0"
                    value={form.usageLimit}
                    onChange={handleChange}
                    placeholder="100"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

                {/* Expiry */}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-2">
                    Expiry Date
                  </label>

                  <input
                    type="date"
                    name="expiryDate"
                    value={form.expiryDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:border-gray-950 focus:bg-white transition"
                  />
                </div>

              </div>

              {/* Active */}
              <div className="mt-6 flex items-center gap-3">

                <input
                  id="isActive"
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                  className="w-4 h-4 accent-gray-950"
                />

                <label
                  htmlFor="isActive"
                  className="text-sm font-semibold text-gray-800"
                >
                  Coupon is active
                </label>

              </div>

              {/* Actions */}
              <div className="mt-7 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Coupon"
                    : "Create Coupon"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>

              </div>
            </form>

          </section>
        )}

        {/* Coupon Summary */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          <div className="bg-gray-950 text-white rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-semibold">
              Total Coupons
            </p>

            <p className="mt-4 text-4xl font-light">
              {coupons.length}
            </p>

            <p className="mt-2 text-xs text-white/45">
              Promotions created
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-[26px] p-6 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
              Active
            </p>

            <p className="mt-4 text-4xl font-light text-gray-950">
              {
                coupons.filter(
                  (coupon) =>
                    getStatus(coupon) === "Active"
                ).length
              }
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Currently available
            </p>
          </div>

          <div className="bg-[#e7e1d6] rounded-[26px] p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold">
              Expired
            </p>

            <p className="mt-4 text-4xl font-light text-gray-950">
              {
                coupons.filter(
                  (coupon) =>
                    getStatus(coupon) === "Expired"
                ).length
              }
            </p>

            <p className="mt-2 text-xs text-gray-500">
              No longer available
            </p>
          </div>

        </section>

        {/* Coupons */}
        <section className="bg-white border border-gray-100 rounded-[30px] shadow-sm overflow-hidden">

          <div className="p-5 sm:p-7 border-b border-gray-100">

            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold">
              Promotion Library
            </p>

            <h2 className="mt-2 text-xl font-semibold text-gray-950">
              All Coupons
            </h2>

          </div>

          {loading ? (
            <div className="p-6 space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 rounded-2xl bg-gray-100 animate-pulse"
                />
              ))}
            </div>
          ) : coupons.length === 0 ? (
            <div className="px-6 py-20 text-center">

              <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                %
              </div>

              <h2 className="mt-5 text-xl font-semibold text-gray-950">
                No coupons yet
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Create your first promotional coupon.
              </p>

              <button
                type="button"
                onClick={openCreateForm}
                className="mt-6 px-6 py-3 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
              >
                Create Coupon
              </button>

            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden xl:block overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-gray-50 border-b border-gray-100">

                    <tr>
                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Coupon
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Discount
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Minimum
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Expiry
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Usage
                      </th>

                      <th className="px-6 py-4 text-left text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Status
                      </th>

                      <th className="px-6 py-4 text-right text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                        Actions
                      </th>
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {coupons.map((coupon) => {
                      const couponStatus =
                        getStatus(coupon);

                      return (
                        <tr
                          key={coupon._id}
                          className="hover:bg-gray-50/70 transition"
                        >

                          <td className="px-6 py-5">
                            <p className="font-bold text-gray-950 text-sm tracking-wide">
                              {coupon.code}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                              Created{" "}
                              {formatDate(
                                coupon.createdAt
                              )}
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <p className="text-sm font-semibold text-gray-950">
                              {coupon.discount}
                              {coupon.discountType ===
                              "percentage"
                                ? "%"
                                : " Rs."}
                            </p>

                            {coupon.maxDiscount > 0 && (
                              <p className="text-xs text-gray-400 mt-1">
                                Max{" "}
                                {formatCurrency(
                                  coupon.maxDiscount
                                )}
                              </p>
                            )}
                          </td>

                          <td className="px-6 py-5">
                            <p className="text-sm font-medium text-gray-800">
                              {formatCurrency(
                                coupon.minOrderAmount
                              )}
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <p className="text-sm text-gray-700">
                              {formatDate(
                                coupon.expiryDate
                              )}
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <p className="text-sm font-semibold text-gray-900">
                              {coupon.usedCount || 0}
                              {" / "}
                              {coupon.usageLimit || "∞"}
                            </p>
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`inline-flex px-3 py-1.5 rounded-full border text-[10px] font-semibold ${getStatusClasses(
                                couponStatus
                              )}`}
                            >
                              {couponStatus}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <div className="flex justify-end gap-2">

                              <button
                                type="button"
                                onClick={() =>
                                  openEditForm(
                                    coupon
                                  )
                                }
                                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(
                                    coupon._id
                                  )
                                }
                                disabled={
                                  deletingId ===
                                  coupon._id
                                }
                                className="px-4 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 disabled:opacity-50 transition"
                              >
                                {deletingId ===
                                coupon._id
                                  ? "Deleting..."
                                  : "Delete"}
                              </button>

                            </div>
                          </td>

                        </tr>
                      );
                    })}

                  </tbody>

                </table>

              </div>

              {/* Mobile / Tablet */}
              <div className="xl:hidden divide-y divide-gray-100">

                {coupons.map((coupon) => {
                  const couponStatus =
                    getStatus(coupon);

                  return (
                    <article
                      key={coupon._id}
                      className="p-5 sm:p-6"
                    >

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Coupon
                          </p>

                          <h3 className="mt-1 text-xl font-bold tracking-wide text-gray-950">
                            {coupon.code}
                          </h3>
                        </div>

                        <span
                          className={`self-start px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusClasses(
                            couponStatus
                          )}`}
                        >
                          {couponStatus}
                        </span>

                      </div>

                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="rounded-2xl bg-gray-50 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Discount
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-900">
                            {coupon.discount}
                            {coupon.discountType ===
                            "percentage"
                              ? "%"
                              : " Rs."}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-gray-50 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Minimum Order
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-900">
                            {formatCurrency(
                              coupon.minOrderAmount
                            )}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-gray-50 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Maximum Discount
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-900">
                            {formatCurrency(
                              coupon.maxDiscount
                            )}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-gray-50 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Expiry
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-900">
                            {formatDate(
                              coupon.expiryDate
                            )}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-gray-50 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                            Usage
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-900">
                            {coupon.usedCount || 0}
                            {" / "}
                            {coupon.usageLimit || "∞"}
                          </p>
                        </div>

                      </div>

                      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">

                        <button
                          type="button"
                          onClick={() =>
                            openEditForm(
                              coupon
                            )
                          }
                          className="flex-1 px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                        >
                          Edit Coupon
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              coupon._id
                            )
                          }
                          disabled={
                            deletingId ===
                            coupon._id
                          }
                          className="flex-1 px-5 py-3 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 disabled:opacity-50 transition"
                        >
                          {deletingId === coupon._id
                            ? "Deleting..."
                            : "Delete Coupon"}
                        </button>

                      </div>

                    </article>
                  );
                })}

              </div>
            </>
          )}

        </section>

      </main>
    </div>
  );
};

export default AdminCoupons;