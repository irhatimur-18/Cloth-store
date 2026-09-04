import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Profile = () => {
  const navigate = useNavigate();

  // Store logged-in user data
  const [user, setUser] = useState(null);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Fetch user profile
  useEffect(() => {
    const getProfile = async () => {
      try {
        const { data } = await API.get("/user/profile");
        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold">Loading Profile...</h2>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Page Title */}
        <h1 className="text-4xl font-bold mb-10">
          My Profile
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold">
              Personal Information
            </h2>

            <p className="mt-5 text-gray-700">
              <span className="font-semibold">
                Name:
              </span>{" "}
              {user?.name}
            </p>

            <p className="mt-3 text-gray-700">
              <span className="font-semibold">
                Email:
              </span>{" "}
              {user?.email}
            </p>

            <p className="mt-3 text-gray-700">
              <span className="font-semibold">
                Phone:
              </span>{" "}
              {user?.phone || "Not Added"}
            </p>

            <button
              onClick={() => navigate("/edit-profile")}
              className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Edit Profile
            </button>

          </div>

          {/* Orders */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold">
              My Orders
            </h2>

            <p className="mt-4 text-gray-600">
              View your previous purchases and track your order status.
            </p>

            <button
              onClick={() => navigate("/orders")}
              className="mt-6 w-full border border-black py-3 rounded-lg hover:bg-black hover:text-white transition"
            >
              View Orders
            </button>

          </div>

          {/* Saved Address */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold">
              Saved Address
            </h2>

            <p className="mt-4 text-gray-600">
              Manage your shipping addresses for faster checkout.
            </p>

            <button
              onClick={() => navigate("/addresses")}
              className="mt-6 w-full border border-black py-3 rounded-lg hover:bg-black hover:text-white transition"
            >
              Manage Address
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Profile;