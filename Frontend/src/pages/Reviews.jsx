import { useEffect, useState } from "react";
import API from "../services/api";


const Reviews = () => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    fetchReviews();

  }, []);




  const fetchReviews = async () => {

    try {

      const { data } = await API.get(
        "/reviews"
      );


      console.log("All Reviews:", data);


      setReviews(data.data || []);


    } catch(error) {

      console.log(
        "Reviews Error:",
        error
      );


    } finally {

      setLoading(false);

    }

  };




  return (

    <div className="min-h-screen bg-gray-50 py-16">


      <div className="max-w-7xl mx-auto px-6">


        <h1 className="text-4xl font-bold mb-10">
          All Customer Reviews
        </h1>




        {loading ? (

          <div className="bg-white p-8 rounded-xl shadow text-center">
            Loading Reviews...
          </div>


        ) : reviews.length === 0 ? (

          <div className="bg-white p-10 rounded-xl shadow text-center">
            No Reviews Found
          </div>


        ) : (


          <div className="space-y-6">


            {reviews.map((review)=>(


              <div
                key={review._id}
                className="bg-white rounded-3xl shadow-xl p-8"
              >


                <div className="flex justify-between">


                  <div>

                    <h2 className="font-bold text-xl">
                      {review.user?.name}
                    </h2>


                    <p className="text-gray-400">
                      {review.user?.email}
                    </p>


                  </div>



                  <div className="text-yellow-500 text-xl">

                    {"⭐".repeat(review.rating)}

                  </div>


                </div>





                <div className="mt-5">

                  <h3 className="font-semibold">
                    Product:
                  </h3>


                  <p className="text-gray-600">
                    {review.product?.name}
                  </p>


                </div>





                <p className="mt-5 text-gray-700 text-lg">
                  {review.comment}
                </p>


              </div>


            ))}


          </div>


        )}


      </div>


    </div>

  );

};


export default Reviews;