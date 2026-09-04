const ReturnPolicy = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 right-1/2 h-80 w-80 translate-x-1/2 rounded-full bg-white/[0.05] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 text-center">

          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/50">
            CLOTHIFY
          </p>

          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em]">
            Return Policy
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-8 text-white/60">
            We want you to feel confident with every CLOTHIFY purchase.
            Here is everything you need to know about returns and exchanges.
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">

        <div className="space-y-8">

          {/* Return Window */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Return Window
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Eligible items may be returned within 14 days of delivery.
              The item must meet our return requirements before a return
              can be accepted.
            </p>
          </div>

          {/* Eligibility */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Return Eligibility
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              To be eligible for a return, the product should be unused,
              unworn and in its original condition. Original packaging,
              tags and other included accessories should be retained
              whenever applicable.
            </p>

            <ul className="mt-5 space-y-3 text-sm sm:text-base text-gray-600">
              <li>• Item must be unused and unworn.</li>
              <li>• Original tags should remain attached.</li>
              <li>• Product should be returned in suitable packaging.</li>
              <li>• Proof of purchase may be required.</li>
            </ul>
          </div>

          {/* Non Returnable */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Non-Returnable Items
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Certain products may not be eligible for return because
              of hygiene, personalization, damage caused after delivery,
              or other applicable restrictions.
            </p>
          </div>

          {/* Damaged / Wrong Item */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Damaged or Incorrect Items
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              If you receive a damaged, defective or incorrect product,
              please contact our support team as soon as possible.
              We may request photos or other information to help resolve
              the issue quickly.
            </p>
          </div>

          {/* Exchange */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Exchanges
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Exchanges may be available depending on product availability
              and the reason for the request. Please contact our support
              team before sending an item back.
            </p>
          </div>

          {/* Refund */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Refunds
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Once your returned item has been received and inspected,
              we will review the return request. If approved, the refund
              process will depend on the original payment method and
              applicable processing times.
            </p>
          </div>

          {/* Return Shipping */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Return Shipping
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
              Return shipping arrangements and costs may vary depending
              on the reason for the return. Please contact our support
              team for instructions before returning your order.
            </p>
          </div>

          {/* Contact */}
          <div className="rounded-3xl bg-black p-7 sm:p-9 lg:p-10 text-white">

            <p className="text-xs uppercase tracking-[0.25em] text-white/50">
              Need Help?
            </p>

            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold">
              Contact CLOTHIFY Support
            </h2>

            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-7 text-white/60">
              If you have questions about a return, exchange or refund,
              our support team is here to help.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">

              <a
                href="mailto:Irhatimur@gmail.com"
                className="text-sm font-semibold underline underline-offset-4 hover:text-gray-300 transition"
              >
                Irhatimur@gmail.com
              </a>

              <a
                href="tel:03050587102"
                className="text-sm font-semibold underline underline-offset-4 hover:text-gray-300 transition"
              >
                03050587102
              </a>

            </div>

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

export default ReturnPolicy;