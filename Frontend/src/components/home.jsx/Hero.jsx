import heroImage from "../../assets/hero.png";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 min-h-screen flex items-center">

      {/* Background Blur */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-indigo-300 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">

          {/* Left Content */}
          <div>

            <span className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-8 shadow">
              ✨ NEW SEASON 2026
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-gray-900">
              Wear Confidence
              <span className="block text-indigo-600">
                Not Just Clothes
              </span>
            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">
              Discover timeless fashion designed for modern lifestyles.
              Premium quality, luxurious comfort and effortless elegance
              crafted to make every moment stylish.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 mt-10">

              <Link
                to="/shop"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all duration-300"
              >
                Shop Now
                <FaArrowRight />
              </Link>

              <Link
                to="/shop"
                className="border-2 border-gray-300 hover:border-indigo-600 hover:text-indigo-600 px-8 py-4 rounded-xl font-semibold text-center hover:scale-105 transition-all duration-300"
              >
                Explore Collection
              </Link>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-14">

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  50K+
                </h2>
                <p className="text-gray-500 mt-2">
                  Happy Customers
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  500+
                </h2>
                <p className="text-gray-500 mt-2">
                  Premium Products
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  99%
                </h2>
                <p className="text-gray-500 mt-2">
                  Positive Reviews
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="relative flex justify-center">

            <div className="absolute w-[420px] h-[420px] bg-indigo-300 rounded-full blur-3xl opacity-30"></div>

            <img
              src={heroImage}
              alt="Fashion Model"
              className="relative z-10 w-full max-w-lg object-contain drop-shadow-2xl hover:scale-105 transition-all duration-700"
            />

            {/* Rating Card */}
            <Link
              to="/reviews"
              className="absolute top-8 left-0 lg:-left-10 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl px-5 py-4 z-20 hover:scale-105 transition-all block"
            >
              <p className="text-yellow-500 text-lg">
                ⭐⭐⭐⭐⭐
              </p>

              <h3 className="font-bold text-gray-900">
                4.9 Rating
              </h3>

              <p className="text-sm text-gray-500">
                Trusted by Customers
              </p>
            </Link>

            {/* Customers Card */}
            <div className="absolute bottom-10 -left-5 lg:-left-12 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl px-6 py-4 z-20">

              <h2 className="text-2xl font-bold text-indigo-600">
                50K+
              </h2>

              <p className="text-gray-600 text-sm">
                Happy Customers
              </p>

            </div>

            {/* Shipping Card */}
            <Link
              to="/shipping-policy"
              className="absolute top-32 right-0 lg:-right-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl px-6 py-4 z-20 hover:scale-105 transition-all block"
            >
              <h3 className="font-bold text-gray-900">
                🚚 Free Shipping
              </h3>

              <p className="text-sm text-gray-500">
                Worldwide Delivery
              </p>
            </Link>

          </div>

        </div>

      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">

        <span className="text-gray-500 text-sm mb-2">
          Scroll Down
        </span>

        <div className="w-[2px] h-10 bg-gray-400 rounded-full"></div>

      </div>

    </section>
  );
};

export default Hero;