import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const EditProfile = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);



  // Fetch profile
  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const { data } = await API.get("/auth/profile");

        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
        });


      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };


    fetchProfile();

  }, []);





  // Handle input change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };





  // Update profile
  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      setSaving(true);


      await API.put("/auth/profile", {

        name: formData.name,
        email: formData.email,
        phone: formData.phone,

      });



      alert("Profile updated successfully.");

      navigate("/profile");


    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to update profile."
      );


    } finally {

      setSaving(false);

    }

  };





  if (loading) {

    return (

      <section className="min-h-screen flex items-center justify-center">

        <h2 className="text-2xl font-semibold">
          Loading...
        </h2>

      </section>

    );

  }





  return (

    <section className="min-h-screen bg-gray-50 py-20 px-6">


      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">


        <h1 className="text-3xl font-bold mb-8">
          Edit Profile
        </h1>




        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >



          {/* Full Name */}

          <div>

            <label className="block mb-2 font-medium">
              Full Name
            </label>


            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your full name"
              required
            />

          </div>







          {/* Email */}

          <div>

            <label className="block mb-2 font-medium">
              Email Address
            </label>


            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your email"
              required
            />

          </div>







          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Phone Number
            </label>


            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your phone number"
            />

          </div>








          {/* Buttons */}

          <div className="flex gap-4 pt-4">


            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >

              {
                saving
                ? "Saving..."
                : "Save Changes"
              }

            </button>





            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="flex-1 border border-black py-3 rounded-lg hover:bg-black hover:text-white transition"
            >

              Cancel

            </button>



          </div>




        </form>



      </div>


    </section>

  );

};


export default EditProfile;