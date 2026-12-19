import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "Men",
    value: "men",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
    items: "120+ Products",
  },
  {
    id: 2,
    name: "Women",
    value: "women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    items: "180+ Products",
  },
  {
    id: 3,
    name: "Kids",
    value: "kids",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85",
    items: "80+ Products",
  },
  {
    id: 4,
    name: "Accessories",
    value: null,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
    items: "60+ Products",
  },
];

const Categories = () => {
  return (
    <section className="relative py-24 md:py-32 bg-[#fafafa] overflow-hidden">

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">

          <span className="inline-flex items-center gap-3 text-indigo-600 text-xs md:text-sm font-bold uppercase tracking-[0.3em]">
            <span className="w-8 h-px bg-indigo-600" />
            Explore Collection
            <span className="w-8 h-px bg-indigo-600" />
          </span>

          <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-gray-950">
            Shop By{" "}
            <span className="text-indigo-600">
              Category
            </span>
          </h2>

          <p className="mt-6 text-gray-500 text-base md:text-lg leading-7 max-w-2xl mx-auto">
            Discover carefully selected fashion collections
            designed to bring elegance, confidence and
            timeless style to every look.
          </p>

        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">

          {categories.map((category) => (

            <Link
              to={
                category.value
                  ? `/shop?category=${category.value}`
                  : "/shop"
              }
              key={category.id}
              className="group relative h-[430px] md:h-[480px] rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >

              {/* CATEGORY IMAGE */}
              <img
                src={category.image}
                alt={`${category.name} fashion collection`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5 group-hover:from-black/90 transition-all duration-500" />

              {/* TOP LABEL */}
              <div className="absolute top-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                  Collection
                </span>
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">

                <p className="text-white/70 text-sm mb-2">
                  {category.items}
                </p>

                <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
                  {category.name}
                </h3>

                {/* SHOP BUTTON */}
                <div className="mt-5 flex items-center justify-between">

                  <span className="text-white font-semibold text-sm">
                    Shop Collection
                  </span>

                  <span className="w-11 h-11 rounded-full bg-white text-gray-950 flex items-center justify-center transform transition-all duration-500 group-hover:bg-indigo-600 group-hover:text-white group-hover:translate-x-1">
                    <FaArrowRight className="text-sm" />
                  </span>

                </div>

              </div>

              {/* HOVER BORDER */}
              <div className="absolute inset-0 rounded-[30px] border border-white/0 group-hover:border-white/30 transition-all duration-500 pointer-events-none" />

            </Link>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 text-center">

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gray-950 text-white font-semibold hover:bg-indigo-600 transition-all duration-300 shadow-lg"
          >
            Explore All Products
            <FaArrowRight className="text-sm" />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default Categories;