import { useNavigate } from "react-router-dom";

const OfferBanner = () => {
  const navigate = useNavigate();

  // Change the offer percentage from here
  const offerPercentage = 40;

  const handleShopCollection = () => {
    navigate("/shop");
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] bg-black text-white shadow-2xl">

        {/* Decorative Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-20 h-80 w-80 rounded-full bg-white/[0.04] blur-3xl" />

          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/[0.03] blur-3xl" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.08),transparent_35%)]" />
        </div>

        {/* Content */}
        <div className="relative z-10 grid lg:grid-cols-2 items-center gap-10 lg:gap-16 p-7 sm:p-10 md:p-14 lg:p-16">

          {/* Left Side */}
          <div className="max-w-2xl">

            {/* Small Label */}
            <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
              <span className="h-px w-8 bg-white/50" />

              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-white/60">
                Limited Time Offer
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-7xl font-semibold tracking-[-0.045em] leading-[0.95]">
              Get{" "}
              <span className="text-white">
                {offerPercentage}%
              </span>{" "}
              Off
              <br />
              <span className="text-white/70">
                New Collection
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 sm:mt-7 max-w-lg text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-white/55">
              Discover refined essentials and statement pieces designed
              for modern wardrobes. Shop our latest premium collection
              before the offer ends.
            </p>

            {/* Button */}
            <button
              type="button"
              onClick={handleShopCollection}
              className="group mt-7 sm:mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 sm:px-9 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-black transition-all duration-300 hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Shop Collection

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>

          {/* Right Side - Offer Visual */}
          <div className="relative flex justify-center lg:justify-end">

            <div className="relative w-full max-w-[500px] aspect-square sm:aspect-[1.15/1] lg:aspect-square rounded-[1.75rem] overflow-hidden bg-gradient-to-br from-zinc-800 via-zinc-700 to-black border border-white/10">

              {/* Large Decorative Circles */}
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full border border-white/10" />

              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-white/10" />

              <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/[0.07]" />

              {/* Grid Lines */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute left-1/2 top-0 h-full w-px bg-white" />
                <div className="absolute top-1/2 left-0 h-px w-full bg-white" />
              </div>

              {/* Center Offer */}
              <div className="absolute inset-0 flex items-center justify-center">

                <div className="text-center">

                  <p className="text-[5.5rem] sm:text-8xl md:text-9xl lg:text-[8rem] xl:text-[9rem] font-light leading-none tracking-[-0.08em]">
                    {offerPercentage}
                    <span className="text-[3rem] sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl align-top">
                      %
                    </span>
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-white/30" />

                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-white/50">
                      Exclusive Offer
                    </p>

                    <span className="h-px w-8 bg-white/30" />
                  </div>

                </div>
              </div>

              {/* Corner Label */}
              <div className="absolute top-5 right-5 sm:top-7 sm:right-7 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/60">
                  New Season
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      </div>
    </section>
  );
};

export default OfferBanner;