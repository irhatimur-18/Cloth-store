import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import AdminSidebar from "../admin/AdminSidebar";
import AdminNavbar from "../admin/AdminNavbar";

const AdminAddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    brand: "",
    color: "",
    sizes: [],
    stock: "",
    featured: false,
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
    { value: "kids", label: "Kids" },
    { value: "unisex", label: "Unisex" },
  ];

  const colors = [
    "Black",
    "White",
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Pink",
    "Purple",
    "Brown",
    "Grey",
    "Navy",
  ];

  const availableSizes = [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL",
  ];

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSizeChange = (size) => {
    setFormData((previous) => {
      const alreadySelected = previous.sizes.includes(size);

      return {
        ...previous,
        sizes: alreadySelected
          ? previous.sizes.filter((item) => item !== size)
          : [...previous.sizes, size],
      };
    });

    setError("");
    setSuccess("");
  };

  const handleImageChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));

    setError("");
    setSuccess("");
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      return "Product name is required.";
    }

    if (!formData.price || Number(formData.price) < 0) {
      return "Please enter a valid product price.";
    }

    if (!formData.description.trim()) {
      return "Product description is required.";
    }

    if (!formData.category) {
      return "Please select a category.";
    }

    if (!formData.brand.trim()) {
      return "Brand is required.";
    }

    if (!formData.color) {
      return "Please select a color.";
    }

    if (formData.sizes.length === 0) {
      return "Please select at least one size.";
    }

    if (
      formData.stock === "" ||
      Number(formData.stock) < 0 ||
      !Number.isInteger(Number(formData.stock))
    ) {
      return "Please enter a valid stock quantity.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Admin authentication token not found. Please login again.");
        setLoading(false);
        return;
      }

      const data = new FormData();

      data.append("name", formData.name.trim());
      data.append("price", Number(formData.price));
      data.append("description", formData.description.trim());
      data.append("category", formData.category);
      data.append("brand", formData.brand.trim());
      data.append("color", formData.color);
      data.append("stock", Number(formData.stock));
      data.append("featured", formData.featured);

      formData.sizes.forEach((size) => {
        data.append("sizes", size);
      });

      if (image) {
        data.append("image", image);
      }

      const response = await API.post("/product/create", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data?.success) {
        setSuccess("Product added successfully.");

        setFormData({
          name: "",
          price: "",
          description: "",
          category: "",
          brand: "",
          color: "",
          sizes: [],
          stock: "",
          featured: false,
        });

        removeImage();

        setTimeout(() => {
          navigate("/admin/products");
        }, 800);
      } else {
        setError(
          response.data?.message ||
            "Unable to create product. Please try again."
        );
      }
    } catch (err) {
      console.error("Create Product Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to create product. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <AdminNavbar />

        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

          {/* Header */}
          <section className="mb-8">

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">

              <div className="min-w-0">

                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">
                  <span>Admin</span>
                  <span>/</span>
                  <span>Products</span>
                  <span>/</span>
                  <span>Add</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-gray-950">
                  Add Product
                </h1>

                <p className="mt-3 text-gray-500 max-w-xl leading-6">
                  Create a new product and add it to your fashion collection.
                </p>

              </div>

              <Link
                to="/admin/products"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition"
              >
                ← Back to Products
              </Link>

            </div>

          </section>

          {/* Messages */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 xl:grid-cols-[0.85fr_1.15fr] gap-6">

              {/* Image Section */}
              <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

                <div className="mb-5">

                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    Product Media
                  </p>

                  <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-gray-950">
                    Product Image
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Upload a clear product image. Maximum file size is 5MB.
                  </p>

                </div>

                <label
                  htmlFor="product-image"
                  className="block cursor-pointer"
                >

                  <div className="aspect-square rounded-[24px] bg-gray-50 border-2 border-dashed border-gray-200 overflow-hidden hover:border-gray-400 transition">

                    {preview ? (
                      <img
                        src={preview}
                        alt="Product preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center">

                        <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-2xl text-gray-400">
                          +
                        </div>

                        <p className="mt-5 font-semibold text-gray-900">
                          Upload Product Image
                        </p>

                        <p className="mt-2 text-sm text-gray-400">
                          JPG, JPEG, PNG or WEBP
                        </p>

                      </div>
                    )}

                  </div>

                  <input
                    id="product-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>

                {preview && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="mt-4 w-full py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                  >
                    Remove Image
                  </button>
                )}

              </section>

              {/* Product Information */}
              <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

                <div className="mb-7">

                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    Product Information
                  </p>

                  <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-gray-950">
                    Product Details
                  </h2>

                </div>

                <div className="space-y-6">

                  {/* Name */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Product Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Premium Cotton Shirt"
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    />

                  </div>

                  {/* Price + Stock */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>

                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Price
                      </label>

                      <div className="relative">

                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                          Rs.
                        </span>

                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          min="0"
                          step="0.01"
                          placeholder="0"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                        />

                      </div>

                    </div>

                    <div>

                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Stock Quantity
                      </label>

                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        step="1"
                        placeholder="10"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                      />

                    </div>

                  </div>

                  {/* Category + Brand */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>

                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Category
                      </label>

                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                      >
                        <option value="">
                          Select category
                        </option>

                        {categories.map((category) => (
                          <option
                            key={category.value}
                            value={category.value}
                          >
                            {category.label}
                          </option>
                        ))}

                      </select>

                    </div>

                    <div>

                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Brand
                      </label>

                      <input
                        type="text"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="e.g. Clothify"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                      />

                    </div>

                  </div>

                  {/* Color */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Color
                    </label>

                    <select
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    >
                      <option value="">
                        Select color
                      </option>

                      {colors.map((color) => (
                        <option key={color} value={color}>
                          {color}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* Sizes */}
                  <div>

                    <div className="flex items-center justify-between mb-3">

                      <label className="text-sm font-semibold text-gray-900">
                        Available Sizes
                      </label>

                      <span className="text-xs text-gray-400">
                        {formData.sizes.length} selected
                      </span>

                    </div>

                    <div className="flex flex-wrap gap-2">

                      {availableSizes.map((size) => {

                        const selected =
                          formData.sizes.includes(size);

                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              handleSizeChange(size)
                            }
                            className={`min-w-[52px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition ${
                              selected
                                ? "bg-gray-950 text-white border-gray-950"
                                : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}

                    </div>

                  </div>

                  {/* Description */}
                  <div>

                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Description
                    </label>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="6"
                      placeholder="Write a detailed description of the product..."
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none resize-none focus:bg-white focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    />

                  </div>

                  {/* Featured */}
                  <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">

                    <label className="flex items-start gap-3 cursor-pointer">

                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 accent-black"
                      />

                      <span>

                        <span className="block text-sm font-semibold text-gray-900">
                          Featured Product
                        </span>

                        <span className="block mt-1 text-xs text-gray-500 leading-5">
                          Mark this product as featured so it can appear
                          in featured product sections.
                        </span>

                      </span>

                    </label>

                  </div>

                </div>

              </section>

            </div>

            {/* Submit */}
            <section className="mt-6 bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                <div>

                  <h2 className="text-lg font-semibold text-gray-950">
                    Ready to publish?
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Review the information and add this product to your collection.
                  </p>

                </div>

                <div className="flex flex-col sm:flex-row gap-3">

                  <Link
                    to="/admin/products"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition"
                  >
                    Cancel
                  </Link>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gray-950 text-white font-semibold shadow-lg shadow-gray-950/10 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {loading
                      ? "Adding Product..."
                      : "Add Product"}
                  </button>

                </div>

              </div>

            </section>

          </form>

        </main>

      </div>

    </div>
  );
};

export default AdminAddProduct;