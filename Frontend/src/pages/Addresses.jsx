import { useEffect, useState } from "react";
import API from "../api/axios";

const emptyForm = {
  fullName: "",
  phone: "",
  country: "",
  city: "",
  postalCode: "",
  address: "",
};

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState(emptyForm);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // =========================
  // Get Addresses
  // =========================
  const fetchAddresses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/auth/address");

      setAddresses(response.data.addresses || []);
    } catch (error) {
      console.error("Fetch addresses error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load your addresses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  // =========================
  // Handle Input
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Open Add Form
  // =========================
  const handleAddNew = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setMessage("");
    setError("");
    setShowForm(true);
  };

  // =========================
  // Open Edit Form
  // =========================
  const handleEdit = (address) => {
    setEditingId(address._id);

    setFormData({
      fullName: address.fullName || "",
      phone: address.phone || "",
      country: address.country || "",
      city: address.city || "",
      postalCode: address.postalCode || "",
      address: address.address || "",
    });

    setMessage("");
    setError("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Close Form
  // =========================
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
  };

  // =========================
  // Add / Update Address
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      let response;

      if (editingId) {
        response = await API.put(
          `/auth/address/${editingId}`,
          formData
        );
      } else {
        response = await API.post(
          "/auth/address",
          formData
        );
      }

      setAddresses(response.data.addresses || []);

      setMessage(
        editingId
          ? "Address updated successfully."
          : "Address added successfully."
      );

      setFormData(emptyForm);
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      console.error("Save address error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to save address."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // Delete Address
  // =========================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await API.delete(
        `/auth/address/${id}`
      );

      setAddresses(response.data.addresses || []);

      setMessage("Address deleted successfully.");
    } catch (error) {
      console.error("Delete address error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to delete address."
      );
    }
  };

  // =========================
  // Set Default Address
  // =========================
  const handleSetDefault = async (id) => {
    try {
      setError("");
      setMessage("");

      const response = await API.put(
        `/auth/address/default/${id}`
      );

      setAddresses(response.data.addresses || []);

      setMessage("Default address updated successfully.");
    } catch (error) {
      console.error("Set default address error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to set default address."
      );
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              My Account
            </p>

            <h1 className="text-4xl font-bold text-gray-900">
              Saved Addresses
            </h1>

            <p className="text-gray-600 mt-2">
              Manage your shipping addresses easily.
            </p>
          </div>

          {!showForm && (
            <button
              onClick={handleAddNew}
              className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition"
            >
              + Add New Address
            </button>
          )}
        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-6 rounded-lg bg-green-50 border border-green-200 text-green-700 px-5 py-4">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 text-red-700 px-5 py-4">
            {error}
          </div>
        )}

        {/* ========================= */}
        {/* Address Form */}
        {/* ========================= */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-10">

            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  {editingId
                    ? "Edit Address"
                    : "Add New Address"}
                </h2>

                <p className="text-gray-500 mt-1">
                  Enter your shipping information below.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter full name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    placeholder="Enter country"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Enter city"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Postal Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Postal Code
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                    placeholder="Enter postal code"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Complete Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="House number, street, area..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black resize-none"
                  />
                </div>

              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-7">

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-black text-white px-7 py-3 rounded-lg font-medium hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Address"
                    : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="border border-gray-300 px-7 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>
        )}

        {/* ========================= */}
        {/* Addresses */}
        {/* ========================= */}

        {loading ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <p className="text-gray-500">
              Loading addresses...
            </p>
          </div>
        ) : addresses.length === 0 ? (

          /* Empty State */
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">

            <div className="text-5xl mb-5">
              📍
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              No Saved Addresses
            </h2>

            <p className="text-gray-500 mb-7">
              You haven't added a shipping address yet.
            </p>

            {!showForm && (
              <button
                onClick={handleAddNew}
                className="bg-black text-white px-7 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                Add Your First Address
              </button>
            )}

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {addresses.map((item) => (

              <div
                key={item._id}
                className={`bg-white rounded-2xl border p-6 shadow-sm transition hover:shadow-md ${
                  item.isDefault
                    ? "border-black"
                    : "border-gray-100"
                }`}
              >

                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 mb-5">

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {item.fullName}
                    </h3>

                    {item.isDefault && (
                      <span className="inline-block mt-2 bg-black text-white text-xs font-medium px-3 py-1 rounded-full">
                        Default Address
                      </span>
                    )}
                  </div>

                  <span className="text-2xl">
                    📍
                  </span>

                </div>

                {/* Address Details */}
                <div className="space-y-2 text-gray-600 text-sm">

                  <p>
                    <span className="font-medium text-gray-900">
                      Phone:
                    </span>{" "}
                    {item.phone}
                  </p>

                  <p>
                    <span className="font-medium text-gray-900">
                      Address:
                    </span>{" "}
                    {item.address}
                  </p>

                  <p>
                    <span className="font-medium text-gray-900">
                      City:
                    </span>{" "}
                    {item.city}
                  </p>

                  <p>
                    <span className="font-medium text-gray-900">
                      Postal Code:
                    </span>{" "}
                    {item.postalCode}
                  </p>

                  <p>
                    <span className="font-medium text-gray-900">
                      Country:
                    </span>{" "}
                    {item.country}
                  </p>

                </div>

                {/* Actions */}
                <div className="border-t border-gray-100 mt-6 pt-5 flex flex-wrap gap-3">

                  <button
                    onClick={() => handleEdit(item)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition"
                  >
                    Delete
                  </button>

                  {!item.isDefault && (
                    <button
                      onClick={() =>
                        handleSetDefault(item._id)
                      }
                      className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition"
                    >
                      Set as Default
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default Addresses;