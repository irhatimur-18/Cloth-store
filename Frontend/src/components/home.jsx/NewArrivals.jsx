import { useEffect, useState } from "react";
import {
  FaHeart,
  FaStar,
} from "react-icons/fa";
import API from "../../services/api";

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingProductId, setAddingProductId] = useState(null);
  const [message, setMessage] = useState("");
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

    if (cleanImage.startsWith("/")) {
      return `http://localhost:5000${cleanImage}`;
    }

    return `http://localhost:5000/${cleanImage}`;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(
          "/product/all?sort=newest&limit=4"
        );

        console.log(
          "New Arrivals Response:",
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
      } catch (err) {
        console.error(
          "New Arrivals Fetch Error:",
          err
        );

        setProducts([]);

        setError(
          err.response?.data?.message ||
            "Unable to load new arrivals."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      setAddingProductId(productId);
      setMessage("");
      setError("");

      const response = await API.post(
        "/cart/add",
        {
          productId,
          quantity: 1,
        }
      );

      setMessage(
        response.data?.message ||
          "Product added to cart successfully."
      );
    } catch (err) {
      console.error(
        "Add To Cart Error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Unable to add product to cart."
      );
    } finally {
      setAddingProductId(null);
    }
  };

  if (loading) {
    return (
      <section className="py-20 sm:py-24 bg-[#f7f5f1]">
        <div className="max-w-7xl mx-auto px-5 text-center">

          <div className="mx-auto w-10 h-10 border border-black border-t-transparent rounded-full animate-spin" />

          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gray-500">
            Loading New Arrivals
          </p>

        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#f7f5f1]">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">

          <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-blue-500">
            CLOTHIFY / NEW SEASON
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-[#171717]">
            New{" "}
            <span className="font-light italic">
              Arrivals
            </span>
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-7 text-gray-500">
            Discover the latest pieces added to the
            CLOTHIFY collection.
          </p>

        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-8 max-w-xl mx-auto rounded-xl border border-green-200 bg-green-50 px-5 py-3 text-center text-sm text-green-700">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 max-w-xl mx-auto rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Products */}
        {products.length === 0 ? (

          <div className="py-16 text-center">

            <p className="text-2xl sm:text-3xl font-light italic text-gray-700">
              No new arrivals yet.
            </p>

            <p className="mt-3 text-sm text-gray-500">
              New products added by the admin will appear here.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-14">

            {products.map((product, index) => {

              const imageUrl = getImageUrl(
                product?.image
              );

              const rating = Number(
                product?.rating || 0
              );

              return (
                <article
                  key={product?._id || index}
                  className="group min-w-0"
                >

                  {/* Product Image */}
                  <div className="relative overflow-hidden rounded-[1.5rem] bg-[#e8e3db] aspect-[3/4]">

                    {imageUrl ? (

                      <img
                        src={imageUrl}
                        alt={
                          product?.name ||
                          "Product"
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        onError={(e) => {
                          e.currentTarget.style.display =
                            "none";
                        }}
                      />

                    ) : (

                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        No Image
                      </div>

                    )}

                    {/* New Badge */}
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4">

                      <span className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-semibold">
                        New
                      </span>

                    </div>

                    {/* Product Number */}
                    <div className="absolute bottom-4 left-4">

                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/80 text-white text-[10px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    {/* Wishlist */}
                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4">

                      <button
                        type="button"
                        className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-black text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-black"
                        aria-label="Add to wishlist"
                      >
                        <FaHeart size={12} />
                      </button>

                    </div>

                    {/* Add To Cart */}
                    <div className="absolute left-3 right-3 bottom-3">

                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(
                            product?._id
                          )
                        }
                        disabled={
                          !product?._id ||
                          addingProductId ===
                            product?._id
                        }
                        className="w-full bg-black text-white py-3 sm:py-3.5 rounded-full text-[9px] sm:text-xs uppercase tracking-[0.15em] font-medium shadow-xl transition-all duration-300 hover:bg-[#292929] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {addingProductId ===
                        product?._id
                          ? "Adding..."
                          : "Add To Cart"}
                      </button>

                    </div>

                  </div>

                  {/* Product Information */}
                  <div className="pt-5">

                    <div className="flex items-start justify-between gap-3">

                      <div className="min-w-0">

                        <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-400 truncate">
                          {product?.category ||
                            "CLOTHIFY EDIT"}
                        </p>

                        <h3 className="mt-2 text-sm sm:text-base font-medium text-[#171717] line-clamp-2">
                          {product?.name ||
                            "Product"}
                        </h3>

                      </div>

                      <p className="text-sm sm:text-base font-semibold whitespace-nowrap">
                        Rs.{" "}
                        {Number(
                          product?.price || 0
                        ).toLocaleString()}
                      </p>

                    </div>

                    {/* Five Star Rating */}
                    <div className="flex items-center gap-1.5 mt-3">

                      <div className="flex items-center gap-0.5">

                        {[1, 2, 3, 4, 5].map(
                          (star) => (
                            <FaStar
                              key={star}
                              size={10}
                              className={
                                star <=
                                Math.round(
                                  rating
                                )
                                  ? "text-[#b59b6a]"
                                  : "text-gray-300"
                              }
                            />
                          )
                        )}

                      </div>

                      <span className="text-xs font-medium text-gray-700">
                        {rating.toFixed(1)}
                      </span>

                      <span className="text-xs text-gray-400">
                        ({product?.numReviews || 0})
                      </span>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        )}

      </div>

    </section>
  );
};

export default NewArrivals;