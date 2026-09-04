import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import AdminSidebar from "../admin/AdminSidebar";
import AdminNavbar from "../admin/AdminNavbar";

const ManageProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "men",
    brand: "",
    color: "Black",
    sizes: [],
    stock: "",
    featured: false,
  });

  const [image, setImage] = useState("");
  const [newImage, setNewImage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    "men",
    "women",
    "kids",
    "unisex",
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
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await API.get(`/product/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data.success) {
          const product = response.data.data;

          setFormData({
            name: product.name || "",
            price: product.price ?? "",
            description: product.description || "",
            category: product.category || "men",
            brand: product.brand || "",
            color: product.color || "Black",
            sizes: Array.isArray(product.sizes)
              ? product.sizes
              : [],
            stock: product.stock ?? "",
            featured: Boolean(product.featured),
          });

          setImage(product.image || "");
        } else {
          setError("Unable to load product.");
        }
      } catch (err) {
        console.error("Manage Product Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load product."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSizeChange = (size) => {
    setFormData((previous) => {
      const isSelected =
        previous.sizes.includes(size);

      return {
        ...previous,
        sizes: isSelected
          ? previous.sizes.filter(
              (item) => item !== size
            )
          : [...previous.sizes, size],
      };
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    setNewImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Product description is required.");
      return;
    }

    if (!formData.brand.trim()) {
      setError("Brand is required.");
      return;
    }

    if (
      formData.price === "" ||
      Number(formData.price) < 0
    ) {
      setError("Please enter a valid price.");
      return;
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      setError("Please enter a valid stock quantity.");
      return;
    }

    if (formData.sizes.length === 0) {
      setError("Please select at least one size.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const data = new FormData();

      data.append(
        "name",
        formData.name.trim()
      );

      data.append(
        "price",
        String(Number(formData.price))
      );

      data.append(
        "description",
        formData.description.trim()
      );

      data.append(
        "category",
        formData.category
      );

      data.append(
        "brand",
        formData.brand.trim()
      );

      data.append(
        "color",
        formData.color
      );

      formData.sizes.forEach((size) => {
        data.append("sizes", size);
      });

      data.append(
        "stock",
        String(Number(formData.stock))
      );

      data.append(
        "featured",
        String(formData.featured)
      );

      if (newImage) {
        data.append("image", newImage);
      }

      const response = await API.put(
        `/product/update/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        setSuccess(
          response.data.message ||
            "Product updated successfully."
        );

        const updatedProduct =
          response.data.data;

        if (updatedProduct) {
          setFormData({
            name:
              updatedProduct.name || "",
            price:
              updatedProduct.price ?? "",
            description:
              updatedProduct.description ||
              "",
            category:
              updatedProduct.category ||
              "men",
            brand:
              updatedProduct.brand || "",
            color:
              updatedProduct.color ||
              "Black",
            sizes:
              Array.isArray(
                updatedProduct.sizes
              )
                ? updatedProduct.sizes
                : [],
            stock:
              updatedProduct.stock ?? "",
            featured:
              Boolean(
                updatedProduct.featured
              ),
          });

          setImage(
            updatedProduct.image ||
              image
          );
        }

        setNewImage(null);

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        setTimeout(() => {
          navigate(
            `/admin/products/${id}`
          );
        }, 1000);
      } else {
        setError(
          response.data.message ||
            "Product update failed."
        );
      }
    } catch (err) {
      console.error(
        "Update Product Error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Unable to update product. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f7f9] flex">
        <AdminSidebar />

        <div className="flex-1 min-w-0">
          <AdminNavbar />

          <main className="p-5 sm:p-8 lg:p-10">
            <div className="animate-pulse space-y-6">

              <div className="h-10 bg-gray-200 rounded-xl w-72" />

              <div className="bg-white rounded-[28px] p-8">

                <div className="h-8 bg-gray-100 rounded-xl w-48 mb-8" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {[1, 2, 3, 4, 5, 6].map(
                    (item) => (
                      <div
                        key={item}
                        className="h-14 bg-gray-100 rounded-xl"
                      />
                    )
                  )}

                </div>

              </div>

            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7f9] flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <AdminNavbar />

        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

            <div>

              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">

                <span>Admin</span>
                <span>/</span>
                <span>Products</span>
                <span>/</span>
                <span>Manage</span>

              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-950">
                Manage Product
              </h1>

              <p className="mt-2 text-gray-500">
                Update your product information and inventory.
              </p>

            </div>

            <Link
              to={`/admin/products/${id}`}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition"
            >
              ← Product Details
            </Link>

          </div>

          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
              {success}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Product Information */}

            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="mb-7">

                <h2 className="text-xl font-semibold text-gray-950">
                  Product Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Keep your product information accurate and up to date.
                </p>

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="lg:col-span-2">

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Product Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    placeholder="Enter product name"
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    placeholder="Enter price"
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    min="0"
                    value={formData.stock}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    placeholder="Enter stock quantity"
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 bg-white outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                  >

                    {categories.map(
                      (category) => (
                        <option
                          key={category}
                          value={category}
                        >
                          {category
                            .charAt(0)
                            .toUpperCase() +
                            category.slice(
                              1
                            )}
                        </option>
                      )
                    )}

                  </select>

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Brand
                  </label>

                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                    placeholder="Enter brand"
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Color
                  </label>

                  <select
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 bg-white outline-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                  >

                    {colors.map(
                      (color) => (
                        <option
                          key={color}
                          value={color}
                        >
                          {color}
                        </option>
                      )
                    )}

                  </select>

                </div>

              </div>

              <div className="mt-6">

                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={
                    formData.description
                  }
                  onChange={handleChange}
                  rows="6"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none resize-none focus:border-gray-400 focus:ring-4 focus:ring-gray-100 transition"
                  placeholder="Enter product description"
                />

              </div>

            </section>

            {/* Sizes */}

            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="mb-7">

                <h2 className="text-xl font-semibold text-gray-950">
                  Sizes
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Select all sizes available for this product.
                </p>

              </div>

              <div className="flex flex-wrap gap-3">

                {availableSizes.map(
                  (size) => {

                    const selected =
                      formData.sizes.includes(
                        size
                      );

                    return (
                      <button
                        type="button"
                        key={size}
                        onClick={() =>
                          handleSizeChange(
                            size
                          )
                        }
                        className={`min-w-[58px] px-4 py-3 rounded-xl border font-semibold transition ${
                          selected
                            ? "bg-gray-950 text-white border-gray-950"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  }
                )}

              </div>

            </section>

            {/* Product Image */}

            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="mb-7">

                <h2 className="text-xl font-semibold text-gray-950">
                  Product Image
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Upload a new image if you want to replace the current one.
                </p>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                  <div className="aspect-square max-w-sm rounded-[24px] bg-gray-100 overflow-hidden">

                    {newImage ? (
                      <img
                        src={URL.createObjectURL(
                          newImage
                        )}
                        alt="New product preview"
                        className="w-full h-full object-cover"
                      />
                    ) : image ? (
                      <img
                        src={image}
                        alt={
                          formData.name ||
                          "Product"
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}

                  </div>

                </div>

                <div className="flex flex-col justify-center">

                  <label className="inline-flex items-center justify-center cursor-pointer border border-gray-200 rounded-xl px-5 py-3.5 font-semibold text-gray-900 hover:bg-gray-50 transition">

                    Choose New Image

                    <input
                      type="file"
                      accept="image/*"
                      onChange={
                        handleImageChange
                      }
                      className="hidden"
                    />

                  </label>

                  {newImage && (
                    <p className="text-sm text-gray-500 mt-3 break-words">
                      Selected:{" "}
                      {newImage.name}
                    </p>
                  )}

                </div>

              </div>

            </section>

            {/* Featured */}

            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                <div>

                  <h2 className="text-xl font-semibold text-gray-950">
                    Featured Product
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Display this product in featured collections.
                  </p>

                </div>

                <label className="inline-flex items-center gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    name="featured"
                    checked={
                      formData.featured
                    }
                    onChange={
                      handleChange
                    }
                    className="w-5 h-5 accent-black"
                  />

                  <span className="font-semibold text-gray-800">
                    Featured
                  </span>

                </label>

              </div>

            </section>

            {/* Actions */}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

              <Link
                to={`/admin/products/${id}`}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gray-950 text-white font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {saving
                  ? "Saving Changes..."
                  : "Save Changes"}
              </button>

            </div>

          </form>

        </main>

      </div>

    </div>
  );
};

export default ManageProduct;