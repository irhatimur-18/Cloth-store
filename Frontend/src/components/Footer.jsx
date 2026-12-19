import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaArrowUp,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-16 sm:mt-20 overflow-hidden bg-black text-white">

      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/[0.035] blur-3xl" />

        <div className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-white/[0.02] blur-3xl" />

        <div className="absolute top-1/2 -right-40 h-80 w-80 rounded-full bg-white/[0.015] blur-3xl" />
      </div>

      {/* Main Footer */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Top Brand Area */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-5">

            <Link
              to="/"
              onClick={handleScrollTop}
              className="group inline-block"
            >
              <h2 className="text-3xl font-bold tracking-[-0.05em] sm:text-4xl">
                CLOTHIFY
              </h2>

              <div className="mt-2 h-px w-8 bg-white/40 transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/45 sm:text-base">
              Premium fashion clothing designed for modern lifestyles.
              Discover refined essentials, contemporary silhouettes and
              timeless styles created for everyday confidence.
            </p>

            {/* Social */}
            <div className="mt-7 flex items-center gap-3">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/45 transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/45 transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/45 transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
              >
                <FaTwitter size={15} />
              </a>

            </div>

          </div>

          {/* Shop */}
          <div className="lg:col-span-2">

            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
              Shop
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-white/45">

              <li>
                <Link
                  to="/shop"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  New Arrivals
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  Best Sellers
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  Wishlist
                </Link>
              </li>

            </ul>

          </div>

          {/* Support */}
          <div className="lg:col-span-2">

            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
              Support
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-white/45">

              <li>
                <Link
                  to="/contact"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/shipping-policy"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  Shipping Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/return-policy"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  Return Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/faq"
                  onClick={handleScrollTop}
                  className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  FAQs
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div className="lg:col-span-3">

            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
              Contact
            </h3>

            <div className="mt-6 space-y-5">

              <a
                href="mailto:Irhatimur@gmail.com"
                className="group flex items-start gap-3"
              >
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <FaEnvelope size={13} />
                </span>

                <span className="pt-1 text-sm leading-6 text-white/45 transition-colors duration-300 group-hover:text-white break-all">
                  Irhatimur@gmail.com
                </span>
              </a>

              <a
                href="tel:03050587102"
                className="group flex items-center gap-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <FaPhone size={12} />
                </span>

                <span className="text-sm text-white/45 transition-colors duration-300 group-hover:text-white">
                  03050587102
                </span>
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/[0.08] sm:my-12" />

        {/* Bottom */}
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">

          <p className="text-center text-xs text-white/30 sm:text-left">
            © 2026 CLOTHIFY. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-white/35">

            <Link
              to="/privacy-policy"
              onClick={handleScrollTop}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-white/10" />

            <Link
              to="/terms"
              onClick={handleScrollTop}
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>

            <span className="h-3 w-px bg-white/10" />

            <button
              type="button"
              onClick={handleScrollTop}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              Back to Top
              <FaArrowUp size={11} />
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;




