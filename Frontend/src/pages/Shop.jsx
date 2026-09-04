import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [addingProductId, setAddingProductId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/product/all");

        console.log(response.data);

        setProducts(response.data.data || []);
      } catch (error) {
        console.log("Product Fetch Error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =========================
  // Add Product To Cart
  // =========================
  const handleAddToCart = async (productId) => {
    try {
      setAddingProductId(productId);
      setMessage("");
      setError("");

      const response = await API.post("/cart/add", {
        productId: productId,
        quantity: 1,
      });

      console.log("Add To Cart Response:", response.data);

      setMessage(
        response.data.message ||
          "Product added to cart successfully."
      );
    } catch (error) {
      console.log("Add To Cart Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    } finally {
      setAddingProductId(null);
    }
  };

  // =========================
  // Loading State
  // =========================
  if (loading) {
    return (
      <main className="min-h-[70vh] bg-[#f7f5f1] flex items-center justify-center px-6">
        <div className="text-center">

          <div className="mx-auto w-10 h-10 border border-[#171717] border-t-transparent rounded-full animate-spin" />

          <p className="mt-6 text-xs tracking-[0.35em] uppercase text-[#77716a]">
            Loading Collection
          </p>

        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#f7f5f1] text-[#171717]">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden">

        <div className="absolute -top-40 -right-40 w-[420px] h-[420px] rounded-full bg-[#ddd4c6]/40 blur-3xl pointer-events-none" />

        <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#e5ded4]/50 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

          <div className="min-h-[480px] flex items-end pb-20 sm:pb-24 lg:pb-28">

            <div className="w-full">

              <div className="flex items-center gap-4 mb-7">

                <span className="w-12 h-px bg-[#171717]" />

                <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#77716a]">
                  CLOTHIFY / COLLECTION
                </span>

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

                <div className="lg:col-span-8">

                  <h1 className="text-[clamp(4rem,11vw,9rem)] leading-[0.78] tracking-[-0.07em] font-semibold">

                    The

                    <br />

                    <span className="font-light italic">
                      Collection.
                    </span>

                  </h1>

                </div>

                <div className="lg:col-span-4 lg:pb-3">

                  <p className="max-w-sm text-sm sm:text-base leading-7 text-[#716c65]">
                    A considered collection of modern silhouettes,
                    timeless essentials and effortless pieces designed
                    for contemporary lifestyles.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          COLLECTION INTRO
      ====================================================== */}

      <section className="border-y border-[#ded9d1] bg-[#efebe5]">

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-6">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <p className="text-xs uppercase tracking-[0.25em] text-[#6f6961]">
              Curated for everyday expression
            </p>

            <p className="text-xs uppercase tracking-[0.2em] text-[#8a837a]">
              {products.length} Pieces
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          MESSAGES
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {message && (
          <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-700 flex items-center justify-between gap-4">

            <span>{message}</span>

            <button
              type="button"
              onClick={() => setMessage("")}
              className="text-green-800 font-semibold"
            >
              ×
            </button>

          </div>
        )}

        {error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 flex items-center justify-between gap-4">

            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-red-800 font-semibold"
            >
              ×
            </button>

          </div>
        )}

      </section>


      {/* =====================================================
          PRODUCTS
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24">

        {products.length === 0 ? (

          <div className="min-h-[300px] flex items-center justify-center">

            <div className="text-center">

              <p className="text-4xl font-light italic">
                Nothing here yet.
              </p>

              <p className="mt-3 text-sm text-[#77716a]">
                No products are currently available.
              </p>

            </div>

          </div>

        ) : (

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 sm:gap-y-16">

            {products.map((product, index) => (

              <article
                key={product._id}
                className="group"
              >

                {/* ================= PRODUCT IMAGE ================= */}

                <div className="relative overflow-hidden bg-[#e9e5de] aspect-[3/4]">

                  {/* PRODUCT VIEW */}

                  <Link
                    to={`/product/${product._id}`}
                    className="block w-full h-full"
                    aria-label={`View ${product.name}`}
                  >

                    <img
                      src={
                        product.image?.startsWith("http")
                          ? product.image
                          : `http://localhost:5000/${product.image?.replace(/^\/+/, "")}`
                      }
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                  </Link>


                  {/* Product Number */}

                  <div className="absolute top-4 left-4 pointer-events-none">

                    <span className="inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-full bg-white/90 backdrop-blur-sm text-[10px] tracking-[0.15em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>


                  {/* Image Overlay */}

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 pointer-events-none" />


                  {/* VIEW PRODUCT BUTTON */}

                  <div className="absolute top-4 right-4">

                    <Link
                      to={`/product/${product._id}`}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-[10px] uppercase tracking-[0.18em] font-semibold shadow-lg hover:bg-black hover:text-white transition-all duration-300"
                    >
                      View Product
                    </Link>

                  </div>


                  {/* Add To Cart */}

                  <div className="absolute left-3 right-3 bottom-3">

                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(product._id)
                      }
                      disabled={
                        addingProductId === product._id
                      }
                      className="w-full bg-black text-white py-3 sm:py-3.5 px-4 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-medium transition-all duration-300 hover:bg-[#292929] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                      {addingProductId === product._id
                        ? "Adding..."
                        : "Add To Cart"}
                    </button>

                  </div>

                </div>


                {/* ================= PRODUCT INFO ================= */}

                <div className="pt-5">

                  {/* Product Name */}

                  <Link
                    to={`/product/${product._id}`}
                    className="block"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div className="min-w-0">

                        <h2 className="text-sm sm:text-base font-medium tracking-tight truncate hover:underline">
                          {product.name}
                        </h2>

                        <p className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#938c83]">
                          CLOTHIFY EDIT
                        </p>

                      </div>

                      <p className="text-sm sm:text-base font-medium whitespace-nowrap">
                        ${product.price}
                      </p>

                    </div>

                  </Link>


                  {/* Mobile Add To Cart */}

                  <button
                    type="button"
                    onClick={() =>
                      handleAddToCart(product._id)
                    }
                    disabled={
                      addingProductId === product._id
                    }
                    className="sm:hidden mt-4 w-full bg-black text-white py-2.5 rounded-full text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#292929] disabled:opacity-50"
                  >
                    {addingProductId === product._id
                      ? "Adding..."
                      : "Add To Cart"}
                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>


      {/* =====================================================
          BOTTOM EDITORIAL CTA
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-24 lg:pb-32">

        <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#171717] text-white px-6 sm:px-12 lg:px-20 py-16 sm:py-20 lg:py-24">

          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full border border-white/10" />

          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-white/10" />

          <div className="relative max-w-3xl">

            <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#b9ad9d]">
              CLOTHIFY
            </p>

            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-[-0.04em] font-semibold">

              Wear your

              <span className="font-light italic text-[#d6cbbb]">
                {" "}story.
              </span>

            </h2>

            <p className="mt-6 max-w-xl text-sm sm:text-base leading-7 text-[#aaa6a0]">
              Fashion should feel effortless. Explore pieces created
              to move with you, wherever life takes you.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Shop;