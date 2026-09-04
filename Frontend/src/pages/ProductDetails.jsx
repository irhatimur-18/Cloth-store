import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import API from "../services/api";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sizes = ["S", "M", "L", "XL"];

  // ==========================================
  // FETCH PRODUCT + REVIEWS
  // ==========================================
  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  // ==========================================
  // FETCH PRODUCT
  // ==========================================
  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/product/${id}`);

      setProduct(data.data || data.product);
    } catch (error) {
      console.error("Product Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load product."
      );
    }
  };

  // ==========================================
  // FETCH REVIEWS
  // ==========================================
  const fetchReviews = async () => {
    try {
      const { data } = await API.get(
        `/reviews/product/${id}`
      );

      console.log("Product Reviews:", data);

      setReviews(data.data || []);
    } catch (error) {
      console.error("Reviews Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ADD TO CART
  // ==========================================
  const handleAddToCart = async () => {
    try {
      setMessage("");
      setError("");

      if (!selectedSize) {
        setError("Please select a size first.");
        return;
      }

      setAddingToCart(true);

      const { data } = await API.post("/cart/add", {
        productId: id,
        quantity: 1,
        size: selectedSize,
      });

      setMessage(
        data.message ||
          "Product added to cart successfully."
      );
    } catch (error) {
      console.error("Add To Cart Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  // ==========================================
  // ADD TO WISHLIST
  // ==========================================
  const handleAddToWishlist = async () => {
    try {
      setMessage("");
      setError("");

      setWishlistLoading(true);

      const { data } = await API.post(
        "/wishlist/add",
        {
          productId: id,
        }
      );

      setMessage(
        data.message ||
          "Product added to wishlist."
      );
    } catch (error) {
      console.error(
        "Wishlist Error:",
        error
      );

      if (error.response?.status === 401) {
        setError(
          "Please login to add products to wishlist."
        );
      } else {
        setError(
          error.response?.data?.message ||
            "Unable to add product to wishlist."
        );
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  // ==========================================
  // SUBMIT REVIEW
  // ==========================================
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!selectedRating) {
      setError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a review.");
      return;
    }

    try {
      setSubmittingReview(true);

      const { data } = await API.post(
        "/reviews/add",
        {
          productId: id,
          rating: selectedRating,
          comment: comment.trim(),
        }
      );

      setMessage(
        data.message ||
          "Review added successfully."
      );

      setSelectedRating(0);
      setHoverRating(0);
      setComment("");

      await fetchReviews();
      await fetchProduct();
    } catch (error) {
      console.error(
        "Submit Review Error:",
        error
      );

      if (error.response?.status === 401) {
        setError(
          "Please login to submit a review."
        );
      } else {
        setError(
          error.response?.data?.message ||
            "Unable to submit review."
        );
      }
    } finally {
      setSubmittingReview(false);
    }
  };

  // ==========================================
  // IMAGE URL
  // ==========================================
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

  // ==========================================
  // LOADING
  // ==========================================
  if (!product && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f5f1]">
        <div className="text-center">
          <div className="mx-auto w-10 h-10 border border-black border-t-transparent rounded-full animate-spin" />

          <p className="mt-5 text-xs uppercase tracking-[0.3em] text-gray-500">
            Loading Product
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <p className="text-red-500">
          {error || "Product not found."}
        </p>
      </div>
    );
  }

  const imageUrl = getImageUrl(product.image);

  return (
    <section className="min-h-screen bg-[#f7f5f1] py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ==========================================
            GLOBAL MESSAGE
        ========================================== */}

        {(message || error) && (
          <div
            className={`mb-8 max-w-2xl mx-auto rounded-2xl px-5 py-4 text-center text-sm ${
              error
                ? "bg-red-50 text-red-700 border border-red-200"
                : "bg-green-50 text-green-700 border border-green-200"
            }`}
          >
            {error || message}
          </div>
        )}

        {/* ==========================================
            PRODUCT
        ========================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* IMAGE */}

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#e8e3db] aspect-[4/5]">

              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={product.name || "Product"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}

              <span className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold">
                CLOTHIFY
              </span>
            </div>
          </div>

          {/* PRODUCT INFO */}

          <div className="flex flex-col justify-center">

            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
              {product.category || "Fashion"}
            </p>

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#171717]">
              {product.name}
            </h1>

            {/* RATING */}

            <div className="flex flex-wrap items-center gap-3 mt-5">

              <div className="flex items-center gap-1 text-[#b59b6a]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    size={16}
                    className={
                      star <=
                      Math.round(
                        Number(product.rating || 0)
                      )
                        ? "text-[#b59b6a]"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              <span className="font-semibold">
                {Number(
                  product.rating || 0
                ).toFixed(1)}
              </span>

              <span className="text-gray-400 text-sm">
                ({product.numReviews || 0} reviews)
              </span>
            </div>

            {/* PRICE */}

            <p className="mt-7 text-3xl sm:text-4xl font-semibold">
              Rs.{" "}
              {Number(
                product.price || 0
              ).toLocaleString()}
            </p>

            {/* DESCRIPTION */}

            <p className="mt-6 text-gray-500 leading-7 max-w-xl">
              {product.description}
            </p>

            {/* SIZE */}

            <div className="mt-8">

              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">
                  Select Size
                </h3>

                <span className="text-xs text-gray-400">
                  Required
                </span>
              </div>

              <div className="flex flex-wrap gap-3">

                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSize(size)
                    }
                    className={`min-w-[55px] px-5 py-3 rounded-xl border transition ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-white border-gray-300 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}

              </div>
            </div>

            {/* ACTIONS */}

            <div className="flex flex-col sm:flex-row gap-3 mt-8">

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 bg-black text-white py-4 px-6 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-[#292929] transition disabled:opacity-50"
              >
                <FaShoppingCart />

                {addingToCart
                  ? "Adding..."
                  : "Add To Cart"}
              </button>

              <button
                type="button"
                onClick={handleAddToWishlist}
                disabled={wishlistLoading}
                className="sm:w-16 h-14 border border-gray-300 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition disabled:opacity-50"
                aria-label="Add to wishlist"
              >
                <FaHeart />
              </button>

            </div>
          </div>
        </div>

        {/* ==========================================
            REVIEWS
        ========================================== */}

        <div className="mt-20 lg:mt-28 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* WRITE REVIEW */}

          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-gray-100">

            <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
              Share Your Experience
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Write a Review
            </h2>

            <form
              onSubmit={handleSubmitReview}
              className="mt-7"
            >

              {/* STAR SELECTOR */}

              <p className="text-sm font-semibold mb-3">
                Your Rating
              </p>

              <div className="flex gap-2 mb-6">

                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() =>
                      setHoverRating(star)
                    }
                    onMouseLeave={() =>
                      setHoverRating(0)
                    }
                    onClick={() =>
                      setSelectedRating(star)
                    }
                    className="transition-transform hover:scale-110"
                    aria-label={`Rate ${star} stars`}
                  >
                    <FaStar
                      size={28}
                      className={
                        star <=
                        (hoverRating ||
                          selectedRating)
                          ? "text-[#b59b6a]"
                          : "text-gray-300"
                      }
                    />
                  </button>
                ))}

              </div>

              {/* COMMENT */}

              <textarea
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                placeholder="Tell us about your experience..."
                rows="5"
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:border-black resize-none"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full mt-4 bg-black text-white py-4 rounded-full font-semibold hover:bg-[#292929] transition disabled:opacity-50"
              >
                {submittingReview
                  ? "Submitting..."
                  : "Submit Review"}
              </button>
            </form>
          </div>

          {/* CUSTOMER REVIEWS */}

          <div className="lg:col-span-2">

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
                  Customer Feedback
                </p>

                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold">
                  Customer Reviews
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <FaStar className="text-[#b59b6a]" />

                <span className="font-semibold">
                  {Number(
                    product.rating || 0
                  ).toFixed(1)}
                </span>

                <span className="text-gray-400 text-sm">
                  from {product.numReviews || 0} reviews
                </span>
              </div>
            </div>

            {loading ? (
              <p className="text-gray-500">
                Loading Reviews...
              </p>
            ) : reviews.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-8 text-center border border-gray-100">
                <FaStar className="mx-auto text-gray-300 text-3xl" />

                <p className="mt-4 text-gray-500">
                  No reviews yet.
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Be the first customer to review this product.
                </p>
              </div>
            ) : (
              <div className="space-y-5">

                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="bg-white rounded-[2rem] p-6 sm:p-7 border border-gray-100 shadow-sm"
                  >

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h3 className="font-semibold text-lg">
                          {review.user?.name ||
                            "Customer"}
                        </h3>

                        <div className="flex gap-1 mt-2">
                          {[1, 2, 3, 4, 5].map(
                            (star) => (
                              <FaStar
                                key={star}
                                size={13}
                                className={
                                  star <=
                                  review.rating
                                    ? "text-[#b59b6a]"
                                    : "text-gray-300"
                                }
                              />
                            )
                          )}
                        </div>
                      </div>

                      <span className="text-xs text-gray-400">
                        Verified Review
                      </span>
                    </div>

                    <p className="mt-5 text-gray-600 leading-7">
                      {review.comment}
                    </p>
                  </div>
                ))}

              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;