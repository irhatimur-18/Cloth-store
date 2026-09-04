import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import AdminSidebar from "../admin/AdminSidebar";
import AdminNavbar from "../admin/AdminNavbar";

const AdminProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getImageUrl = (image) => {
    if (!image || typeof image !== "string") {
      return "";
    }

    const cleanImage = image.trim();

    if (!cleanImage) {
      return "";
    }

    if (
      cleanImage.startsWith("http://") ||
      cleanImage.startsWith("https://") ||
      cleanImage.startsWith("data:")
    ) {
      return cleanImage;
    }

    const serverURL = "http://localhost:5000";

    if (cleanImage.startsWith("/")) {
      return `${serverURL}${cleanImage}`;
    }

    return `${serverURL}/${cleanImage}`;
  };

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      setImageError(false);

      const token = localStorage.getItem("token");

      const response = await API.get(`/product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setProduct(response.data.data);
      } else {
        setError("Unable to load product.");
      }
    } catch (err) {
      console.error("Product Details Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load product details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);

      const token = localStorage.getItem("token");

      const response = await API.delete(
        `/product/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        navigate("/admin/products");
      }
    } catch (err) {
      console.error("Delete Product Error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete product."
      );
    } finally {
      setDeleting(false);
    }
  };

  const getStockStatus = (stock) => {
    const quantity = Number(stock || 0);

    if (quantity === 0) {
      return {
        label: "Out of Stock",
        className:
          "bg-red-50 text-red-600 border border-red-100",
      };
    }

    if (quantity <= 5) {
      return {
        label: "Low Stock",
        className:
          "bg-amber-50 text-amber-700 border border-amber-100",
      };
    }

    return {
      label: "In Stock",
      className:
        "bg-emerald-50 text-emerald-700 border border-emerald-100",
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f7f9] flex">

        <AdminSidebar />

        <div className="flex-1 min-w-0">

          <AdminNavbar />

          <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

            <div className="animate-pulse space-y-6">

              <div className="h-10 bg-gray-200 rounded-xl w-64" />

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <div className="bg-white rounded-[28px] p-6">
                  <div className="aspect-square bg-gray-100 rounded-3xl" />
                </div>

                <div className="bg-white rounded-[28px] p-6">
                  <div className="h-8 bg-gray-100 rounded-xl w-1/2 mb-6" />
                  <div className="space-y-4">
                    <div className="h-20 bg-gray-100 rounded-2xl" />
                    <div className="h-20 bg-gray-100 rounded-2xl" />
                    <div className="h-20 bg-gray-100 rounded-2xl" />
                  </div>
                </div>

              </div>

            </div>

          </main>

        </div>

      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#f6f7f9] flex">

        <AdminSidebar />

        <div className="flex-1 min-w-0">

          <AdminNavbar />

          <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

            <div className="max-w-3xl mx-auto bg-white rounded-[28px] border border-gray-100 shadow-sm p-6 sm:p-8 text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 flex items-center justify-center text-2xl text-red-500">
                !
              </div>

              <h1 className="mt-5 text-2xl font-semibold text-gray-900">
                Product Not Found
              </h1>

              <p className="mt-2 text-gray-500">
                {error ||
                  "This product could not be loaded."}
              </p>

              <Link
                to="/admin/products"
                className="inline-flex mt-6 bg-gray-950 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
              >
                Back to Products
              </Link>

            </div>

          </main>

        </div>

      </div>
    );
  }

  const stockStatus = getStockStatus(product.stock);

  const imageUrl = getImageUrl(product.image);

  return (
    <div className="min-h-screen bg-[#f6f7f9] flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <AdminNavbar />

        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

            <div className="min-w-0">

              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">
                <span>Admin</span>
                <span>/</span>
                <span>Products</span>
                <span>/</span>
                <span>Details</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-950">
                Product Details
              </h1>

              <p className="mt-2 text-gray-500">
                Review and manage this product.
              </p>

            </div>

            <Link
              to="/admin/products"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition"
            >
              ← Back to Products
            </Link>

          </div>

          {/* Product Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6">

            {/* Image */}
            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="aspect-square rounded-[24px] bg-gray-100 overflow-hidden">

                {imageUrl && !imageError ? (
                  <img
                    src={imageUrl}
                    alt={product.name || "Product"}
                    className="w-full h-full object-cover"
                    onError={() => {
                      console.error(
                        "Product image failed to load:",
                        imageUrl
                      );

                      setImageError(true);
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">

                    <div className="text-4xl mb-3">
                      ◇
                    </div>

                    <p className="text-sm">
                      Product image unavailable
                    </p>

                  </div>
                )}

              </div>

              <div className="mt-6 flex flex-wrap gap-3">

                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold ${stockStatus.className}`}
                >
                  <span className="w-2 h-2 rounded-full bg-current" />
                  {stockStatus.label}
                </span>

                {product.featured && (
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-gray-950 text-white text-xs font-semibold">
                    Featured
                  </span>
                )}

              </div>

              {/* Image URL information for debugging */}
              {imageUrl && imageError && (
                <div className="mt-4 rounded-2xl bg-red-50 border border-red-100 p-4">

                  <p className="text-xs font-semibold text-red-600">
                    Image could not be loaded.
                  </p>

                  <p className="mt-1 text-xs text-red-500 break-all">
                    {imageUrl}
                  </p>

                </div>
              )}

            </section>

            {/* Information */}
            <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-5 sm:p-7">

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                <div className="min-w-0">

                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
                    Product
                  </p>

                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-gray-950 break-words">
                    {product.name}
                  </h2>

                </div>

                <p className="text-2xl font-bold text-gray-950 whitespace-nowrap">
                  Rs.{" "}
                  {Number(
                    product.price || 0
                  ).toLocaleString()}
                </p>

              </div>

              {/* Description */}
              <div className="mt-7">

                <p className="text-sm font-semibold text-gray-900">
                  Description
                </p>

                <p className="mt-2 text-gray-500 leading-7">
                  {product.description ||
                    "No description available."}
                </p>

              </div>

              {/* Product Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Category
                  </p>

                  <p className="mt-1 font-semibold capitalize text-gray-900">
                    {product.category || "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Brand
                  </p>

                  <p className="mt-1 font-semibold text-gray-900 break-words">
                    {product.brand || "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Color
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    {product.color || "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Stock
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    {product.stock ?? 0}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Rating
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    {Number(
                      product.rating || 0
                    ).toFixed(1)}{" "}
                    / 5
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-400">
                    Reviews
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    {product.numReviews ?? 0}
                  </p>
                </div>

              </div>

              {/* Sizes */}
              <div className="mt-8">

                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Available Sizes
                </p>

                <div className="flex flex-wrap gap-2">

                  {Array.isArray(product.sizes) &&
                  product.sizes.length > 0 ? (
                    product.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-4 py-2 rounded-xl bg-gray-100 text-sm font-semibold text-gray-700"
                      >
                        {size}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-400">
                      No sizes available
                    </span>
                  )}

                </div>

              </div>

              {/* Actions */}
              <div className="mt-9 flex flex-col sm:flex-row gap-3">

                <Link
                  to={`/admin/products/${product._id}/manage`}
                  className="flex-1 inline-flex items-center justify-center bg-gray-950 text-white px-5 py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition"
                >
                  Edit Product
                </Link>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 inline-flex items-center justify-center bg-red-600 text-white px-5 py-3.5 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {deleting
                    ? "Deleting..."
                    : "Delete Product"}
                </button>

              </div>

            </section>

          </div>

        </main>

      </div>

    </div>
  );
};

export default AdminProductDetails;