import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/contact", formData);

      if (response.data.success) {
        setSuccessMessage(response.data.message);

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      console.error(
        "Contact Form Error:",
        error.response?.data || error.message
      );

      setErrorMessage(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#f8f7f4] text-[#171717]">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#171717] text-white">

        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9b79c]/10 rounded-full blur-3xl" />

        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#d8cbb8]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

          <div className="min-h-[500px] flex items-center">

            <div className="max-w-4xl py-24 sm:py-28 lg:py-32">

              <div className="flex items-center gap-4 mb-8">

                <span className="w-12 h-px bg-[#c9b79c]" />

                <p className="text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#c9b79c]">
                  Get In Touch
                </p>

              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[0.95]">

                Let's talk.

                <br />

                <span className="font-light italic text-[#d8d0c5]">
                  We'd love to hear from you.
                </span>

              </h1>

              <p className="mt-8 max-w-2xl text-base sm:text-lg text-[#b8b5b0] leading-8">
                Have a question about CLOTHIFY, your order, or our
                collections? Our team is here to help.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CONTACT CONTENT ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">


          {/* ================= CONTACT INFO ================= */}
          <div className="lg:col-span-5">

            <p className="text-xs tracking-[0.3em] uppercase text-[#9a8d7d]">
              Contact CLOTHIFY
            </p>

            <h2 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">

              We're here
              <br />

              <span className="font-light italic text-[#8f887f]">
                for you.
              </span>

            </h2>

            <p className="mt-7 text-[#77736d] text-base sm:text-lg leading-8 max-w-md">
              Whether you need help with an order, have a question
              about our products, or simply want to say hello,
              feel free to reach out.
            </p>


            {/* Email */}
            <div className="mt-10 space-y-4">

              <a
                href="mailto:support@clothify.com"
                className="group block bg-white border border-[#e4e0d9] rounded-2xl p-6 hover:bg-[#171717] transition-all duration-300"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-xs tracking-[0.25em] uppercase text-[#9a8d7d]">
                      Email
                    </p>

                    <p className="mt-2 text-lg font-medium group-hover:text-white transition">
                      support@clothify.com
                    </p>

                  </div>

                  <span className="w-10 h-10 rounded-full bg-[#f1eee8] group-hover:bg-white flex items-center justify-center transition">
                    →
                  </span>

                </div>

              </a>


              {/* Phone */}
              <a
                href="tel:+923000000000"
                className="group block bg-white border border-[#e4e0d9] rounded-2xl p-6 hover:bg-[#171717] transition-all duration-300"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-xs tracking-[0.25em] uppercase text-[#9a8d7d]">
                      Phone
                    </p>

                    <p className="mt-2 text-lg font-medium group-hover:text-white transition">
                      +92 300 0000000
                    </p>

                  </div>

                  <span className="w-10 h-10 rounded-full bg-[#f1eee8] group-hover:bg-white flex items-center justify-center transition">
                    →
                  </span>

                </div>

              </a>


              {/* Location */}
              <div className="bg-[#eae6df] rounded-2xl p-6">

                <p className="text-xs tracking-[0.25em] uppercase text-[#8f8272]">
                  Location
                </p>

                <p className="mt-2 text-lg font-medium">
                  Karachi, Pakistan
                </p>

              </div>

            </div>

          </div>


          {/* ================= FORM ================= */}
          <div className="lg:col-span-7">

            <div className="bg-white border border-[#e4e0d9] rounded-[2rem] p-6 sm:p-8 lg:p-10">

              <div className="mb-8">

                <p className="text-xs tracking-[0.3em] uppercase text-[#9a8d7d]">
                  Send A Message
                </p>

                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold">
                  How can we help?
                </h2>

              </div>


              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Name */}
                <div>

                  <label className="block text-sm font-medium mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#ddd8cf] bg-[#faf9f7] px-4 py-4 outline-none focus:border-[#171717] transition"
                  />

                </div>


                {/* Email */}
                <div>

                  <label className="block text-sm font-medium mb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-[#ddd8cf] bg-[#faf9f7] px-4 py-4 outline-none focus:border-[#171717] transition"
                  />

                </div>


                {/* Subject */}
                <div>

                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="w-full rounded-xl border border-[#ddd8cf] bg-[#faf9f7] px-4 py-4 outline-none focus:border-[#171717] transition"
                  />

                </div>


                {/* Message */}
                <div>

                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Write your message..."
                    className="w-full rounded-xl border border-[#ddd8cf] bg-[#faf9f7] px-4 py-4 outline-none focus:border-[#171717] transition resize-none"
                  />

                </div>


                {/* Success */}
                {successMessage && (
                  <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700 text-sm">
                    {successMessage}
                  </div>
                )}


                {/* Error */}
                {errorMessage && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 text-sm">
                    {errorMessage}
                  </div>
                )}


                {/* Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-[#171717] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {loading ? "Sending..." : "Send Message"}

                  {!loading && (
                    <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  )}

                </button>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-24 lg:pb-32">

        <div className="bg-[#e8e2d8] rounded-[2rem] sm:rounded-[2.5rem] px-6 sm:px-12 lg:px-20 py-16 sm:py-20 text-center">

          <p className="text-xs tracking-[0.3em] uppercase text-[#8f8272]">
            Explore CLOTHIFY
          </p>

          <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            Find your next favourite.
          </h2>

          <p className="mt-5 max-w-xl mx-auto text-[#706b64] leading-7">
            Discover our latest collection and find pieces made
            for your style and lifestyle.
          </p>

          <div className="mt-8">

            <Link
              to="/shop"
              className="inline-flex items-center gap-4 bg-[#171717] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition"
            >
              Shop Collection

              <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center">
                →
              </span>

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Contact;