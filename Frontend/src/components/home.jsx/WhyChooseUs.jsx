import {
  FaAward,
  FaShippingFast,
  FaShieldAlt,
  FaUndoAlt,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: FaAward,
    title: "Premium Quality",
    description:
      "Every product is made with premium fabrics and attention to detail.",
  },
  {
    id: 2,
    icon: FaShippingFast,
    title: "Free Shipping",
    description:
      "Fast and secure worldwide delivery on selected orders.",
  },
  {
    id: 3,
    icon: FaShieldAlt,
    title: "Secure Payment",
    description:
      "Your payments are protected with trusted and secure gateways.",
  },
  {
    id: 4,
    icon: FaUndoAlt,
    title: "Easy Returns",
    description:
      "Simple return policy for a stress-free shopping experience.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-gray-100 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-gray-100 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 lg:mb-20">

          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-gray-300" />

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              Why Choose Us
            </p>

            <span className="h-px w-8 bg-gray-300" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-tight text-gray-900">
            Designed For Modern
            <span className="block text-gray-400">
              Shopping
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-gray-500 max-w-2xl mx-auto mt-5 leading-7 sm:leading-8">
            We focus on premium quality, trusted service and a seamless
            shopping experience for every customer.
          </p>

        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-7 sm:p-8 lg:p-9 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">

                  {/* Icon */}
                  <div className="mx-auto mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-gray-100 bg-gray-50 text-gray-900 transition-all duration-500 group-hover:scale-110 group-hover:bg-black group-hover:text-white">
                    <Icon size={32} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-gray-900">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm sm:text-[15px] leading-7 text-gray-500">
                    {item.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mx-auto mt-6 h-px w-8 bg-gray-200 transition-all duration-500 group-hover:w-16 group-hover:bg-black" />

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;