import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="bg-[#f8f7f4] text-[#171717]">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#171717] text-white">

        {/* Soft background glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9b79c]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#d8cbb8]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

          <div className="min-h-[650px] lg:min-h-[720px] flex items-center">

            <div className="max-w-5xl py-24 sm:py-28 lg:py-32">

              {/* Small Label */}
              <div className="flex items-center gap-4 mb-8">

                <span className="w-12 h-px bg-[#c9b79c]" />

                <p className="text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#c9b79c]">
                  The CLOTHIFY Story
                </p>

              </div>


              {/* Main Heading */}
              <h1 className="text-[3.5rem] leading-[0.92] sm:text-7xl lg:text-[7.5rem] font-semibold tracking-[-0.05em]">

                Fashion

                <br />

                <span className="font-light italic text-[#d8d0c5]">
                  with a purpose.
                </span>

              </h1>


              {/* Description */}
              <p className="mt-9 max-w-xl text-base sm:text-lg text-[#b8b5b0] leading-8">
                CLOTHIFY is a modern fashion destination created for
                those who believe that style is more than what you wear.
                It is how you express yourself, your confidence and your
                lifestyle.
              </p>


              {/* CTA */}
              <div className="mt-10">

                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#f4f0e9] text-[#171717] px-7 sm:px-8 py-4 font-medium hover:bg-white transition-all duration-300"
                >
                  Explore Collection

                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#171717] text-white group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= INTRO ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Heading */}
          <div className="lg:col-span-5">

            <p className="text-xs tracking-[0.3em] uppercase text-[#9a8d7d]">
              Who We Are
            </p>

            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
              Made for
              <br />
              <span className="font-light italic text-[#8f887f]">
                modern living.
              </span>
            </h2>

          </div>


          {/* Content */}
          <div className="lg:col-span-7 max-w-2xl">

            <p className="text-xl sm:text-2xl leading-relaxed text-[#363432]">
              Welcome to CLOTHIFY — where contemporary fashion meets
              timeless elegance.
            </p>

            <div className="mt-7 space-y-5 text-[#77736d] text-base sm:text-lg leading-8">

              <p>
                We believe clothing should feel as good as it looks.
                That is why we focus on quality, comfort and carefully
                considered designs.
              </p>

              <p>
                Inspired by modern lifestyles and global fashion,
                CLOTHIFY brings together effortless pieces designed
                to become part of your everyday identity.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PHILOSOPHY ================= */}
      <section className="bg-[#eae6df]">

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

          <div className="max-w-4xl">

            <p className="text-xs tracking-[0.3em] uppercase text-[#8f8272]">
              Our Philosophy
            </p>

            <h2 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
              Less noise.
              <br />
              <span className="font-light italic text-[#756e65]">
                More style.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base sm:text-lg text-[#68635c] leading-8">
              We believe great fashion should feel effortless.
              Clean silhouettes, thoughtful details and timeless
              design come together to create pieces that fit naturally
              into your lifestyle.
            </p>

          </div>

        </div>

      </section>


      {/* ================= VALUES ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-xs tracking-[0.3em] uppercase text-[#9a8d7d]">
            What Defines Us
          </p>

          <h2 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
            Our Core Values
          </h2>

          <p className="mt-5 text-[#77736d] text-base sm:text-lg">
            The principles behind everything we create.
          </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mt-14">

          {/* Card 01 */}
          <div className="group bg-white border border-[#e4e0d9] rounded-[2rem] p-8 sm:p-10 hover:bg-[#171717] transition-all duration-500">

            <div className="flex justify-between items-center">

              <span className="text-xs tracking-[0.25em] text-[#9a8d7d]">
                01
              </span>

              <span className="text-2xl text-[#c9b79c]">
                ✦
              </span>

            </div>

            <h3 className="mt-12 text-2xl font-semibold group-hover:text-white transition-colors">
              Premium Quality
            </h3>

            <p className="mt-4 text-[#77736d] group-hover:text-[#aaa7a1] leading-7 transition-colors">
              Quality fabrics, thoughtful details and a commitment
              to creating fashion you can feel confident wearing.
            </p>

          </div>


          {/* Card 02 */}
          <div className="group bg-white border border-[#e4e0d9] rounded-[2rem] p-8 sm:p-10 hover:bg-[#171717] transition-all duration-500">

            <div className="flex justify-between items-center">

              <span className="text-xs tracking-[0.25em] text-[#9a8d7d]">
                02
              </span>

              <span className="text-2xl text-[#c9b79c]">
                ◇
              </span>

            </div>

            <h3 className="mt-12 text-2xl font-semibold group-hover:text-white transition-colors">
              Modern Design
            </h3>

            <p className="mt-4 text-[#77736d] group-hover:text-[#aaa7a1] leading-7 transition-colors">
              Contemporary silhouettes inspired by global fashion
              while keeping timeless style at the heart of every piece.
            </p>

          </div>


          {/* Card 03 */}
          <div className="group bg-white border border-[#e4e0d9] rounded-[2rem] p-8 sm:p-10 hover:bg-[#171717] transition-all duration-500">

            <div className="flex justify-between items-center">

              <span className="text-xs tracking-[0.25em] text-[#9a8d7d]">
                03
              </span>

              <span className="text-2xl text-[#c9b79c]">
                ○
              </span>

            </div>

            <h3 className="mt-12 text-2xl font-semibold group-hover:text-white transition-colors">
              Customer First
            </h3>

            <p className="mt-4 text-[#77736d] group-hover:text-[#aaa7a1] leading-7 transition-colors">
              From discovering your style to receiving your order,
              we want every part of your CLOTHIFY experience to feel special.
            </p>

          </div>

        </div>

      </section>


      {/* ================= FASHION & LIFESTYLE ================= */}
      <section className="bg-[#171717] text-white">

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

            <div>

              <p className="text-xs tracking-[0.3em] uppercase text-[#c9b79c]">
                Fashion & Lifestyle
              </p>

              <h2 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">

                Your style.

                <br />

                <span className="font-light italic text-[#aaa49b]">
                  Your statement.
                </span>

              </h2>

            </div>


            <div>

              <p className="text-[#aaa7a1] text-base sm:text-lg leading-8">
                Fashion is personal. It reflects your mood, your
                personality and the way you see the world.
              </p>

              <p className="mt-5 text-[#aaa7a1] text-base sm:text-lg leading-8">
                CLOTHIFY brings fashion and lifestyle together to help
                you create a look that feels completely yours.
              </p>


              <div className="grid grid-cols-2 gap-8 mt-10">

                <div className="border-t border-[#3a3937] pt-5">

                  <p className="text-3xl sm:text-4xl font-semibold">
                    01
                  </p>

                  <p className="mt-2 text-sm text-[#77736d]">
                    Contemporary Fashion
                  </p>

                </div>


                <div className="border-t border-[#3a3937] pt-5">

                  <p className="text-3xl sm:text-4xl font-semibold">
                    02
                  </p>

                  <p className="mt-2 text-sm text-[#77736d]">
                    Effortless Lifestyle
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

        <div className="relative overflow-hidden bg-[#e8e2d8] rounded-[2rem] sm:rounded-[2.5rem] px-6 sm:px-12 lg:px-20 py-16 sm:py-20 lg:py-24 text-center">

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/40 rounded-full blur-3xl" />

          <div className="relative">

            <p className="text-xs tracking-[0.3em] uppercase text-[#8f8272]">
              Discover CLOTHIFY
            </p>

            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
              Your style starts here.
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-[#706b64] text-base sm:text-lg leading-8">
              Explore our latest collection and discover pieces
              designed for your everyday style.
            </p>

            <div className="mt-9">

              <Link
                to="/shop"
                className="group inline-flex items-center gap-4 bg-[#171717] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all duration-300"
              >
                Shop CLOTHIFY

                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white text-black group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default About;