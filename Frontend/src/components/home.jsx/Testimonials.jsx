import { useEffect, useState } from "react";
import API from "../../services/api";


const Testimonials = () => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    fetchReviews();

  }, []);




  const fetchReviews = async () => {

    try {

      const { data } = await API.get("/reviews");


      setReviews(
        data.data?.slice(0, 3) || []
      );


    } catch(error) {

      console.log(
        "Testimonials Error:",
        error
      );

    } finally {

      setLoading(false);

    }

  };





  if(loading){

    return (

      <section className="py-16 text-center">

        <h2 className="text-2xl font-bold">
          Loading Reviews...
        </h2>

      </section>

    );

  }




  return (

    <section className="py-16 bg-gray-50">


      <h2 className="text-3xl font-bold text-center mb-10">

        What Our Customers Say

      </h2>



      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6">


        {
          reviews.map((review)=>(


            <div
              key={review._id}
              className="bg-white shadow-lg rounded-2xl p-6 text-center"
            >


              <div className="text-yellow-500 text-xl">

                {"⭐".repeat(review.rating)}

              </div>



              <p className="text-gray-600 mt-4">

                "{review.comment}"

              </p>



              <h3 className="font-bold mt-5">

                {review.user?.name || "Customer"}

              </h3>


            </div>


          ))
        }


      </div>


    </section>

  );

};


export default Testimonials;