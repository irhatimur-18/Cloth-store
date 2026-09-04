import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          CLOTHIFY
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/wishlist">
            ♡
          </Link>

          <Link to="/cart">
            🛒
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="font-semibold hover:text-gray-700"
              >
                👤 {user?.name}
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-5 space-y-4">
          <Link to="/" className="block">Home</Link>
          <Link to="/shop" className="block">Shop</Link>
          <Link to="/about" className="block">About</Link>
          <Link to="/contact" className="block">Contact</Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="block"
              >
                👤 {user?.name}
              </Link>

              <button
                onClick={handleLogout}
                className="block text-red-500 font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="block"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;