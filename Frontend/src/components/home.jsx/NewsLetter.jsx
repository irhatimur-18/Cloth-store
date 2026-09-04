import { useState } from "react";
import API from "../../services/api";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/newsletter/subscribe", {
        email: email.trim(),
      });

      setMessage(
        response.data.message ||
          "Successfully subscribed to our newsletter!"
      );

      setEmail("");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24 text-white">

      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.04] blur-3xl" />

        <div className="absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-white/[0.03] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">

        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="h-px w-8 bg-white/30" />

          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-white/50">
            Stay Connected
          </span>

          <span className="h-px w-8 bg-white/30" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-tight">
          Subscribe To Our Newsletter
        </h2>

        {/* Description */}
        <p className="mt-5 mx-auto max-w-2xl text-sm sm:text-base lg:text-lg leading-7 text-white/55">
          Get exclusive offers, latest trends and special discounts
          directly in your inbox.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubscribe}
          className="mt-8 sm:mt-10 mx-auto max-w-2xl"
        >
          <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl sm:rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md">

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              disabled={loading}
              className="flex-1 min-w-0 bg-transparent px-5 py-3.5 sm:py-3 text-sm sm:text-base text-white placeholder:text-white/35 outline-none disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-white px-7 sm:px-8 py-3.5 sm:py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>

          </div>
        </form>

        {/* Message */}
        {message && (
          <p className="mt-4 text-sm text-white/70">
            {message}
          </p>
        )}

        {/* Privacy Text */}
        <p className="mt-5 text-[11px] sm:text-xs text-white/35">
          No spam. Just premium fashion, exclusive offers and updates.
        </p>

      </div>
    </section>
  );
};

export default Newsletter;