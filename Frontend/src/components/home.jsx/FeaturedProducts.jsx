import { useEffect, useState } from "react";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import API from "../../services/api";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [addingProductId, setAddingProductId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =========================
  // PRODUCT IMAGE URL
  // =========================
  const getImageUrl = (image) => {
    if (!image || typeof image !== "string") {
      return "";
    }

    const cleanImage = image.trim();

    if (!cleanImage) {
      return "";
    }

    // Already complete URL
    if (
      cleanImage.startsWith("http://") ||
      cleanImage.startsWith("https://") ||
      cleanImage.startsWith("data:")
    ) {
      return cleanImage;
    }

    const serverURL = "http://localhost:5000";

    // Example: /uploads/product.jpg
    if (cleanImage.startsWith("/")) {
      return `${serverURL}${cleanImage}`;
    }

    // Example: uploads/product.jpg
    return `${serverURL}/${cleanImage}`;
  };

  // =========================
  // FETCH FEATURED PRODUCTS
  // =========================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(
          "/product/all?featured=true&limit=4"
        );

        console.log(
          "Featured Products Response:",
          response.data
        );

        const productList =
          response.data?.data ||
          response.data?.products ||
          [];

        setProducts(
          Array.isArray(productList)
            ? productList.slice(0, 4)
            : []
        );
      } catch (error) {
        console.error(
          "Featured Products Fetch Error:",
          error
        );

        setProducts([]);

        setError(
          error.response?.data?.message ||
            "Unable to load featured products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =========================
  // ADD TO CART
  // =========================
  const handleAddToCart = async (productId) => {
    try {
      setAddingProductId(productId);
      setMessage("");
      setError("");

      const response = await API.post("/cart/add", {
        productId,
        quantity: 1,
      });

      console.log(
        "Add To Cart Response:",
        response.data
      );

      setMessage(
        response.data?.message ||
          "Product added to cart successfully."
      );
    } catch (error) {
      console.error(
        "Add To Cart Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    } finally {
      setAddingProductId(null);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <section className="py-24 bg-[#f7f5f1]">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="mx-auto w-10 h-10 border border-black border-t-transparent rounded-full animate-spin" />

          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gray-500">
            Loading Featured Collection
          </p>

        </div>

      </section>
    );
  }

  return (
    <section className="py-20 sm:py-24 bg-[#f7f5f1]">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* =========================
            SECTION HEADER
        ========================= */}

        <div className="text-center mb-12 sm:mb-16">

          <p className="text-xs uppercase tracking-[0.35em] text-gray-500">
            CLOTHIFY / FEATURED
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-[#171717]">

            Our Featured{" "}

            <span className="font-light italic">
              Collection
            </span>

          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-7 text-gray-500">
            Discover the pieces selected by CLOTHIFY
            for a refined and effortless wardrobe.
          </p>

        </div>

        {/* =========================
            SUCCESS MESSAGE
        ========================= */}

        {message && (
          <div className="mb-8 max-w-xl mx-auto rounded-xl border border-green-200 bg-green-50 px-5 py-3 text-center text-sm text-green-700">
            {message}
          </div>
        )}

        {/* =========================
            ERROR MESSAGE
        ========================= */}

        {error && (
          <div className="mb-8 max-w-xl mx-auto rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        {/* =========================
            EMPTY STATE
        ========================= */}

        {products.length === 0 ? (

          <div className="py-16 text-center">

            <p className="text-3xl font-light italic text-gray-700">
              No featured pieces yet.
            </p>

            <p className="mt-3 text-sm text-gray-500">
              Featured products selected by the admin
              will appear here.
            </p>

          </div>

        ) : (

          /* =========================
             PRODUCTS GRID
          ========================= */

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10 sm:gap-y-14">

            {products.map((product) => {

              const imageUrl = getImageUrl(
                product.image
              );

              return (

                <article
                  key={product._id}
                  className="group"
                >

                  {/* =========================
                      PRODUCT IMAGE
                  ========================= */}

                  <div className="relative overflow-hidden rounded-[1.5rem] bg-[#e8e3db] aspect-[3/4]">

                    {imageUrl ? (

                      <img
                        src={imageUrl}
                        alt={
                          product.name ||
                          "Product"
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        onError={(event) => {
                          event.currentTarget.style.display =
                            "none";
                        }}
                      />

                    ) : (

                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#e8e3db]">

                        <FaShoppingCart
                          className="text-gray-400"
                          size={30}
                        />

                        <span className="mt-3 text-xs uppercase tracking-widest text-gray-400">
                          No Image
                        </span>

                      </div>

                    )}

                    {/* =========================
                        FEATURED BADGE
                    ========================= */}

                    <div className="absolute top-4 left-4">

                      <span className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full text-[9px] uppercase tracking-[0.2em] font-semibold">
                        Featured
                      </span>

                    </div>

                    {/* =========================
                        WISHLIST BUTTON
                    ========================= */}

                    <div className="absolute top-4 right-4">

                      <button
                        type="button"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-all duration-300 hover:bg-black hover:text-white"
                        aria-label="Add to wishlist"
                      >
                        <FaHeart size={13} />
                      </button>

                    </div>

                    {/* =========================
                        ADD TO CART
                    ========================= */}

                    <div className="absolute left-3 right-3 bottom-3">

                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(
                            product._id
                          )
                        }
                        disabled={
                          addingProductId ===
                          product._id
                        }
                        className="w-full bg-black text-white py-3 sm:py-3.5 rounded-full text-[10px] sm:text-xs uppercase tracking-[0.15em] font-medium shadow-xl transition-all duration-300 hover:bg-[#292929] disabled:opacity-50 disabled:cursor-not-allowed"
                      >

                        {addingProductId ===
                        product._id
                          ? "Adding..."
                          : "Add To Cart"}

                      </button>

                    </div>

                  </div>

                  {/* =========================
                      PRODUCT INFORMATION
                  ========================= */}

                  <div className="pt-5">

                    <div className="flex items-start justify-between gap-3">

                      <div className="min-w-0">

                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                          {product.category ||
                            "CLOTHIFY EDIT"}
                        </p>

                        <h3 className="mt-2 text-sm sm:text-base font-medium text-[#171717] truncate">
                          {product.name}
                        </h3>

                      </div>

                      <p className="text-sm sm:text-base font-semibold whitespace-nowrap">
                        Rs.{" "}
                        {Number(
                          product.price || 0
                        ).toLocaleString()}
                      </p>

                    </div>

                    {/* =========================
                        RATING
                    ========================= */}

                    <div className="flex items-center gap-2 mt-3">

                      <FaStar
                        className="text-[#b59b6a]"
                        size={12}
                      />

                      <span className="text-xs font-medium">
                        {Number(
                          product.rating || 0
                        ).toFixed(1)}
                      </span>

                      <span className="text-xs text-gray-400">
                        (
                        {product.numReviews ||
                          0}
                        )
                      </span>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        )}

        {/* =========================
            SHOP BUTTON
        ========================= */}

        <div className="mt-16 text-center">

          <Link
            to="/shop"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-gray-900 text-gray-900 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300"
          >

            Explore Full Collection

            <span className="ml-3 text-lg">
              →
            </span>

          </Link>

        </div>

      </div>

    </section>
  );
};

export default FeaturedProducts;