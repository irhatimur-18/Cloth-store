import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { name, email, password, confirmPassword } = formData;


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");


    // Password Length Validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }


    // Confirm Password Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }


    try {
      setLoading(true);


      const response = await API.post("/auth/register", {
        name,
        email,
        password,
      });


      console.log("REGISTER SUCCESS:", response.data);


      alert("Registration successful!");


      navigate("/login");


    } catch (error) {


      console.log(
        "REGISTER ERROR:",
        error.response?.data
      );


      setError(
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        "Registration failed."
      );


    } finally {

      setLoading(false);

    }
  };


  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50">

      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">


        <h1 className="text-4xl font-bold text-center">
          Create Account
        </h1>


        <p className="text-gray-600 text-center mt-3">
          Join CLOTHIFY and start shopping today.
        </p>


        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mt-5">
            {error}
          </div>
        )}



        <form 
          className="mt-8" 
          onSubmit={handleRegister}
        >


          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>



          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>



          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              placeholder="Create password (minimum 6 characters)"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>



          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>



          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>


        </form>



        <p className="text-center mt-6 text-gray-600">
          Already have an account?

          <Link
            to="/login"
            className="text-black font-semibold ml-2"
          >
            Login
          </Link>

        </p>


      </div>

    </section>
  );
};


export default Register;