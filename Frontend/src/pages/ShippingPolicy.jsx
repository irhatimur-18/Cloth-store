const ShippingPolicy = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/[0.05] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 text-center">

          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/50">
            CLOTHIFY
          </p>

          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em]">
            Shipping Policy
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-8 text-white/60">
            Everything you need to know about order processing,
            shipping, delivery and tracking.
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">

        <div className="space-y-8">

          {/* Processing */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Order Processing
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Once your order is successfully placed, our team will
              carefully prepare and process your items. Orders are
              normally processed within 1–3 business days.
            </p>
          </div>

          {/* Shipping */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Shipping & Delivery
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              We aim to deliver your order safely and efficiently.
              Delivery times may vary depending on your location,
              shipping method and other circumstances.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">

              <div className="rounded-2xl bg-gray-50 p-5">
                <p className="text-sm font-semibold text-gray-900">
                  Standard Delivery
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Estimated delivery within 3–7 business days.
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-5">
                <p className="text-sm font-semibold text-gray-900">
                  International Delivery
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Delivery times may vary depending on destination
                  and customs processing.
                </p>
              </div>

            </div>
          </div>

          {/* Free Shipping */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Free Shipping
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Free shipping may be available on selected orders,
              products or promotional campaigns. Any applicable
              shipping charges will be shown clearly during checkout
              before you place your order.
            </p>
          </div>

          {/* Tracking */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Order Tracking
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Once your order has been shipped, tracking information
              may be provided when available. You can also check your
              order status through your account.
            </p>
          </div>

          {/* Delays */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Delivery Delays
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Delivery may occasionally take longer due to weather,
              public holidays, customs, courier delays or other
              circumstances beyond our control. We appreciate your
              patience in such situations.
            </p>
          </div>

          {/* Address */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Incorrect Shipping Address
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Please make sure your shipping address and contact
              information are correct before placing your order.
              If you notice an error, contact our support team as soon
              as possible.
            </p>
          </div>

          {/* Contact */}
          <div className="rounded-3xl bg-black p-7 sm:p-9 lg:p-10 text-white">

            <p className="text-xs uppercase tracking-[0.25em] text-white/50">
              Need Help?
            </p>

            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold">
              We're here to help.
            </h2>

            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-7 text-white/60">
              If you have any questions about your shipment or
              delivery, please contact our support team.
            </p>

            <a
              href="mailto:Irhatimur@gmail.com"
              className="inline-block mt-6 text-sm font-semibold underline underline-offset-4 hover:text-gray-300 transition"
            >
              Irhatimur@gmail.com
            </a>

          </div>

        </div>

        {/* Last Updated */}
        <p className="mt-10 text-center text-xs text-gray-400">
          Last updated: August 2026
        </p>

      </section>

    </main>
  );
};

export default ShippingPolicy;