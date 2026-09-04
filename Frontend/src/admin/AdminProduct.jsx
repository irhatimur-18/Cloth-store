import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import AdminSidebar from "../admin/AdminSidebar";
import AdminNavbar from "../admin/AdminNavbar";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

    const imagePath = cleanImage.startsWith("/")
      ? cleanImage
      : `/${cleanImage}`;

    return `${serverURL}${imagePath}`;
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.get("/product/all", {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      });

      console.log("PRODUCT API RESPONSE:", response.data);

      const data = response.data;

      let productList = [];

      if (Array.isArray(data.data)) {
        productList = data.data;
      } else if (Array.isArray(data.products)) {
        productList = data.products;
      } else if (Array.isArray(data)) {
        productList = data;
      }

      setProducts(productList);
    } catch (err) {
      console.error("Products Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again."
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return products;
    }

    return products.filter((product) => {
      const name = product.name?.toLowerCase() || "";
      const category = product.category?.toLowerCase() || "";
      const brand = product.brand?.toLowerCase() || "";

      return (
        name.includes(keyword) ||
        category.includes(keyword) ||
        brand.includes(keyword)
      );
    });
  }, [products, search]);

  const getProductImage = (product) => {
    if (!product) {
      return "";
    }

    if (
      typeof product.image === "string" &&
      product.image.trim()
    ) {
      return getImageUrl(product.image);
    }

    return "";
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

  return (
    <div className="min-h-screen bg-[#f6f7f9] flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <AdminNavbar />

        <main className="p-4 sm:p-6 lg:p-8 xl:p-10">

          {/* Header */}
          <section className="mb-8">

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

              <div className="min-w-0">

                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-3">
                  <span>Clothify</span>
                  <span>/</span>
                  <span>Admin Studio</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-gray-950">
                  Products
                </h1>

                <p className="mt-3 text-gray-500 max-w-xl leading-6">
                  Curate, monitor and manage your entire fashion
                  collection from one place.
                </p>

              </div>

              <Link
                to="/admin/products/add"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-950 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-gray-950/10 hover:bg-gray-800 transition"
              >
                <span className="text-lg">+</span>
                Add Product
              </Link>

            </div>

          </section>

          {/* Search */}
          <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm p-4 sm:p-5 mb-6">

            <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">

              <div className="relative flex-1 min-w-0">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                  ⌕
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, categories or brands..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-11 pr-4 py-3.5 outline-none focus:bg-white focus:border-gray-300 focus:ring-4 focus:ring-gray-100 transition"
                />

              </div>

              <div className="flex items-center justify-between lg:justify-end gap-5 px-2">

                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-900">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </div>

                <button
                  type="button"
                  onClick={fetchProducts}
                  className="text-sm font-semibold text-gray-900 hover:text-gray-500 transition"
                >
                  Refresh
                </button>

              </div>

            </div>

          </section>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Collection */}
          <section className="bg-white border border-gray-100 rounded-[28px] shadow-sm overflow-hidden">

            <div className="px-5 sm:px-7 py-6 border-b border-gray-100">

              <h2 className="text-lg sm:text-xl font-semibold text-gray-950">
                Product Collection
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Manage your current inventory.
              </p>

            </div>

            {/* Loading */}
            {loading && (
              <div className="p-5 sm:p-8">

                <div className="animate-pulse space-y-5">

                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="h-20 bg-gray-100 rounded-2xl"
                    />
                  ))}

                </div>

              </div>
            )}

            {/* Empty */}
            {!loading && filteredProducts.length === 0 && (
              <div className="py-20 px-6 text-center">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center text-2xl text-gray-400">
                  ◇
                </div>

                <h3 className="mt-5 text-xl font-semibold text-gray-900">
                  No products found
                </h3>

                <p className="mt-2 text-gray-500 text-sm">
                  Try changing your search or add a new product.
                </p>

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-5 text-sm font-semibold text-gray-900 underline underline-offset-4"
                  >
                    Clear Search
                  </button>
                )}

              </div>
            )}

            {/* Products */}
            {!loading && filteredProducts.length > 0 && (
              <>

                {/* Desktop / Large Tablet */}
                <div className="hidden lg:block overflow-x-auto">

                  <table className="w-full min-w-[900px]">

                    <thead>
                      <tr className="border-b border-gray-100 text-left">

                        <th className="px-7 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                          Product
                        </th>

                        <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                          Category
                        </th>

                        <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                          Price
                        </th>

                        <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                          Stock
                        </th>

                        <th className="px-5 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                          Status
                        </th>

                        <th className="px-7 py-4 text-xs uppercase tracking-wider text-gray-400 font-semibold text-right">
                          Action
                        </th>

                      </tr>
                    </thead>

                    <tbody>

                      {filteredProducts.map((product) => {

                        const stockStatus = getStockStatus(
                          product.stock
                        );

                        const image = getProductImage(product);

                        return (
                          <tr
                            key={product._id}
                            className="border-b border-gray-50 last:border-b-0 hover:bg-gray-50/70 transition"
                          >

                            <td className="px-7 py-5">

                              <div className="flex items-center gap-4 min-w-[260px]">

                                <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden flex-shrink-0">

                                  {image ? (
                                    <img
                                      src={image}
                                      alt={
                                        product.name ||
                                        "Product"
                                      }
                                      className="w-full h-full object-cover"
                                      loading="lazy"
                                      onError={(event) => {
                                        event.currentTarget.style.display =
                                          "none";
                                      }}
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                      ◇
                                    </div>
                                  )}

                                </div>

                                <div className="min-w-0">

                                  <p className="font-semibold text-gray-900 truncate max-w-[240px]">
                                    {product.name ||
                                      "Unnamed Product"}
                                  </p>

                                  <p className="text-xs text-gray-400 mt-1 truncate max-w-[240px]">
                                    ID: {product._id}
                                  </p>

                                </div>

                              </div>

                            </td>

                            <td className="px-5 py-5">
                              <span className="capitalize text-sm text-gray-600">
                                {product.category || "—"}
                              </span>
                            </td>

                            <td className="px-5 py-5">
                              <span className="font-semibold text-gray-900 whitespace-nowrap">
                                Rs.{" "}
                                {Number(
                                  product.price || 0
                                ).toLocaleString()}
                              </span>
                            </td>

                            <td className="px-5 py-5">
                              <span className="font-semibold text-gray-900">
                                {product.stock ?? 0}
                              </span>
                            </td>

                            <td className="px-5 py-5">

                              <span
                                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${stockStatus.className}`}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {stockStatus.label}
                              </span>

                            </td>

                            <td className="px-7 py-5 text-right">

                              <Link
                                to={`/admin/products/${product._id}`}
                                className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
                              >
                                Manage
                              </Link>

                            </td>

                          </tr>
                        );
                      })}

                    </tbody>

                  </table>

                </div>

                {/* Mobile / Tablet */}
                <div className="lg:hidden divide-y divide-gray-100">

                  {filteredProducts.map((product) => {

                    const stockStatus = getStockStatus(
                      product.stock
                    );

                    const image = getProductImage(product);

                    return (
                      <div
                        key={product._id}
                        className="p-4 sm:p-6"
                      >

                        <div className="flex gap-4">

                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gray-100 overflow-hidden flex-shrink-0">

                            {image ? (
                              <img
                                src={image}
                                alt={
                                  product.name ||
                                  "Product"
                                }
                                className="w-full h-full object-cover"
                                loading="lazy"
                                onError={(event) => {
                                  event.currentTarget.style.display =
                                    "none";
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400">
                                ◇
                              </div>
                            )}

                          </div>

                          <div className="min-w-0 flex-1">

                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">

                              <div className="min-w-0">

                                <h3 className="font-semibold text-gray-900 break-words">
                                  {product.name ||
                                    "Unnamed Product"}
                                </h3>

                                <p className="text-sm text-gray-500 capitalize mt-1">
                                  {product.category ||
                                    "Uncategorized"}
                                </p>

                              </div>

                              <span
                                className={`self-start inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${stockStatus.className}`}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {stockStatus.label}
                              </span>

                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-5">

                              <div>
                                <p className="text-xs text-gray-400">
                                  Price
                                </p>

                                <p className="font-semibold mt-1 text-gray-900">
                                  Rs.{" "}
                                  {Number(
                                    product.price || 0
                                  ).toLocaleString()}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-gray-400">
                                  Stock
                                </p>

                                <p className="font-semibold mt-1 text-gray-900">
                                  {product.stock ?? 0}
                                </p>
                              </div>

                            </div>

                            <Link
                              to={`/admin/products/${product._id}`}
                              className="mt-5 w-full inline-flex items-center justify-center bg-gray-950 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
                            >
                              Manage Product
                            </Link>

                          </div>

                        </div>

                      </div>
                    );
                  })}

                </div>

              </>
            )}

          </section>

        </main>

      </div>

    </div>
  );
};

export default AdminProducts;