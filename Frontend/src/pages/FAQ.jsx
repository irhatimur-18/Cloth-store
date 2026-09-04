import { useState } from "react";
import { FaPlus } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    question: "How can I place an order?",
    answer:
      "Browse our products, select the item you want, add it to your cart, and proceed to checkout. You can then enter your shipping details and choose your preferred payment method.",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "CLOTHIFY supports Cash on Delivery and online payment options where available. Your available payment methods will be shown during checkout.",
  },
  {
    id: 3,
    question: "How long does delivery take?",
    answer:
      "Orders are normally processed within 1–3 business days. Standard delivery may take approximately 3–7 business days depending on your location and courier service.",
  },
  {
    id: 4,
    question: "Do you offer free shipping?",
    answer:
      "Free shipping may be available on selected orders or promotional offers. Any applicable shipping charges will be displayed during checkout before you place your order.",
  },
  {
    id: 5,
    question: "Can I return my order?",
    answer:
      "Eligible items may be returned within 14 days of delivery, provided they meet our return requirements. Please review our Return Policy for complete information.",
  },
  {
    id: 6,
    question: "Can I exchange an item?",
    answer:
      "Exchanges may be available depending on product availability and the reason for the request. Please contact our support team before sending an item back.",
  },
  {
    id: 7,
    question: "How can I track my order?",
    answer:
      "Once your order has been shipped, tracking information may be provided when available. You can also check your order status from your account.",
  },
  {
    id: 8,
    question: "What should I do if I receive a damaged item?",
    answer:
      "Please contact our support team as soon as possible if you receive a damaged, defective, or incorrect item. We may request photos or additional information to help resolve the issue.",
  },
  {
    id: 9,
    question: "Can I cancel my order?",
    answer:
      "If you need to cancel an order, contact our support team as soon as possible. Cancellation may depend on whether the order has already been processed or shipped.",
  },
  {
    id: 10,
    question: "How can I contact CLOTHIFY?",
    answer:
      "You can contact our support team by email at Irhatimur@gmail.com or by phone at 03050587102.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <section className="relative overflow-hidden bg-black text-white">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/[0.05] blur-3xl" />

          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-white/[0.03] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 text-center">

          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/50">
            CLOTHIFY SUPPORT
          </p>

          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em]">
            Frequently Asked Questions
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-8 text-white/60">
            Find quick answers to the most common questions about
            shopping, payments, shipping and returns.
          </p>

        </div>
      </section>

      {/* FAQ Content */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">

        <div className="space-y-4">

          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-gray-300 shadow-md"
                    : "border-gray-100 shadow-sm hover:border-gray-200"
                }`}
              >

                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full items-center justify-between gap-5 px-5 sm:px-7 py-5 sm:py-6 text-left"
                >

                  <span className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>

                  <span
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <FaPlus size={14} />
                  </span>

                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">

                    <p className="px-5 sm:px-7 pb-6 text-sm sm:text-base leading-7 text-gray-500">
                      {faq.answer}
                    </p>

                  </div>
                </div>

              </div>
            );
          })}

        </div>

        {/* Contact CTA */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-black p-7 sm:p-9 lg:p-10 text-center text-white">

          <p className="text-xs uppercase tracking-[0.25em] text-white/50">
            Still Need Help?
          </p>

          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold">
            We're here for you.
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-7 text-white/60">
            If you couldn't find the answer you're looking for,
            our support team will be happy to help.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">

            <a
              href="mailto:Irhatimur@gmail.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              Email Support
            </a>

            <a
              href="tel:03050587102"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
            >
              Call Support
            </a>

          </div>

        </div>

        <p className="mt-10 text-center text-xs text-gray-400">
          Last updated: August 2026
        </p>

      </section>

    </main>
  );
};

export default FAQ;