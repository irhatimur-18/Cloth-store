import { useEffect, useState } from "react";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import API from "../../services/api";

const BestSellers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBestSellers();
  }, []);

  const fetchBestSellers = async () => {
    try {
      setLoading(true);

      const { data } = await API.get(
        "/product/all?sort=rating&limit=4"
      );

      console.log("Best Sellers Response:", data);

      const productList =
        data.products ||
        data.data ||
        [];

      setProducts(
        Array.isArray(productList)
          ? productList.slice(0, 4)
          : []
      );
    } catch (error) {
      console.error(
        "Best Sellers Fetch Error:",
        error
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PRODUCT IMAGE URL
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

  if (loading) {
    return (
      <section className="py-20 sm:py-24 lg:py-28 bg-[#f7f5f1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="text-center">

            <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 border-2 border-gray-300 border-t-black rounded-full animate-spin" />

            <p className="mt-6 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-gray-500">
              Loading Best Sellers
            </p>

          </div>

        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-[#f7f5f1] overflow-hidden">

      {/* Decorative Background */}

      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#e8dfd2] rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#e5ddd1] rounded-full blur-3xl opacity-40 pointer-events-none" />


      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* =====================================
            SECTION HEADER
        ====================================== */}

        <div className="text-center mb-12 sm:mb-14 lg:mb-16">

          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="h-px w-8 sm:w-12 bg-gray-300" />

            <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] font-semibold text-gray-500">
              CLOTHIFY / BEST SELLERS
            </p>

            <span className="h-px w-8 sm:w-12 bg-gray-300" />

          </div>


          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-[#171717]">

            Most
            <span className="font-light italic">
              {" "}Loved
            </span>

          </h2>


          <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base leading-7 text-gray-500">
            Discover the pieces our customers keep coming back for.
            Timeless style, effortless comfort and exceptional quality.
          </p>

        </div>


        {/* =====================================
            NO PRODUCTS
        ====================================== */}

        {products.length === 0 ? (

          <div className="py-16 sm:py-20 text-center">

            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm mb-5">
              <FaStar className="text-gray-300 text-xl" />
            </div>

            <p className="text-xl sm:text-2xl font-light italic text-gray-700">
              No best sellers yet.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Our most loved products will appear here.
            </p>

          </div>

        ) : (

          <>
            {/* =====================================
                PRODUCTS GRID
            ====================================== */}

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10 sm:gap-y-12 lg:gap-y-14">

              {products.map((product) => {

                const imageUrl = getImageUrl(
                  product.image
                );

                return (

                  <article
                    key={product._id}
                    className="group min-w-0"
                  >

                    {/* =================================
                        IMAGE CARD
                    ================================= */}

                    <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] bg-[#e8e3db] shadow-sm">

                      {imageUrl ? (

                        <img
                          src={imageUrl}
                          alt={
                            product.name ||
                            "Best Seller Product"
                          }
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          onError={(event) => {
                            event.currentTarget.style.display =
                              "none";
                          }}
                        />

                      ) : (

                        <div className="absolute inset-0 flex items-center justify-center bg-[#e8e3db]">

                          <span className="text-xs uppercase tracking-widest text-gray-400">
                            Image Unavailable
                          </span>

                        </div>

                      )}


                      {/* Soft Image Overlay */}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />


                      {/* BEST SELLER BADGE */}

                      <div className="absolute top-3 left-3 sm:top-5 sm:left-5">

                        <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md text-black px-3 py-2 sm:px-4 sm:py-2 rounded-full text-[8px] sm:text-[9px] uppercase tracking-[0.18em] font-bold shadow-sm">

                          <span className="w-1.5 h-1.5 rounded-full bg-black" />

                          Best Seller

                        </span>

                      </div>


                      {/* WISHLIST */}

                      <div className="absolute top-3 right-3 sm:top-5 sm:right-5">

                        <button
                          type="button"
                          aria-label="Add to wishlist"
                          className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md text-gray-900 shadow-md hover:bg-black hover:text-white transition-all duration-300"
                        >
                          <FaHeart
                            size={12}
                            className="sm:text-[14px]"
                          />
                        </button>

                      </div>


                      {/* =================================
                          SHOP BUTTON
                      ================================= */}

                      <div className="absolute left-3 right-3 sm:left-4 sm:right-4 bottom-3 sm:bottom-4">

                        <Link
                          to="/shop"
                          className="w-full flex items-center justify-center gap-2 bg-black/95 backdrop-blur-sm text-white py-2.5 sm:py-3.5 rounded-full text-[9px] sm:text-[10px] uppercase tracking-[0.16em] font-semibold shadow-xl hover:bg-white hover:text-black transition-all duration-300"
                        >

                          <FaShoppingCart size={11} />

                          Shop Now

                        </Link>

                      </div>

                    </div>


                    {/* =================================
                        PRODUCT INFORMATION
                    ================================= */}

                    <div className="pt-4 sm:pt-5 px-1">

                      <div className="flex items-start justify-between gap-2">

                        <div className="min-w-0">

                          <p className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-gray-400 font-medium truncate">

                            {product.category ||
                              "CLOTHIFY EDIT"}

                          </p>


                          <h3 className="mt-1.5 sm:mt-2 text-sm sm:text-base lg:text-lg font-medium text-[#171717] leading-5 sm:leading-6 line-clamp-2">

                            {product.name ||
                              "Premium Product"}

                          </h3>

                        </div>


                        <p className="text-sm sm:text-base lg:text-lg font-semibold text-[#171717] whitespace-nowrap">

                          Rs.{" "}

                          {Number(
                            product.price || 0
                          ).toLocaleString()}

                        </p>

                      </div>


                      {/* RATING */}

                      <div className="flex items-center gap-1.5 mt-3">

                        <FaStar
                          className="text-[#b59b6a]"
                          size={11}
                        />

                        <span className="text-[11px] sm:text-xs font-semibold text-gray-700">

                          {Number(
                            product.rating || 0
                          ).toFixed(1)}

                        </span>

                        <span className="text-[10px] sm:text-xs text-gray-400">

                          ({product.numReviews || 0})

                        </span>

                      </div>

                    </div>

                  </article>

                );
              })}

            </div>


            {/* =====================================
                VIEW ALL BUTTON
            ====================================== */}

            <div className="flex justify-center mt-12 sm:mt-14 lg:mt-16">

              <Link
                to="/shop"
                className="group inline-flex items-center justify-center gap-4 border border-black bg-transparent text-black px-7 sm:px-9 py-3.5 sm:py-4 rounded-full text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold hover:bg-black hover:text-white transition-all duration-300"
              >

                View All Products

                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </Link>

            </div>

          </>

        )}

      </div>

    </section>
  );
};

export default BestSellers;