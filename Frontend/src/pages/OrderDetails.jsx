import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

const OrderDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  const fetchOrder = async () => {

    try {

      const { data } = await API.get(`/orders/${id}`);

      setOrder(data.order);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Failed to load order details"
      );

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {
    fetchOrder();
  }, [id]);





  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-semibold">
          Loading Order Details...
        </p>
      </div>
    );

  }





  if (error) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">
          {error}
        </p>
      </div>
    );

  }



  const orderSteps = [
    "Placed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];


  const currentStep = orderSteps.indexOf(order?.orderStatus);




  return (

    <section className="min-h-screen bg-gray-50 py-20 px-6">


      <div className="max-w-5xl mx-auto">



        <button
          onClick={() => navigate("/orders")}
          className="mb-6 text-sm font-medium text-gray-600 hover:text-black"
        >
          ← Back to Orders
        </button>




        <h1 className="text-4xl font-bold mb-8">
          Order Details
        </h1>





        <div className="bg-white rounded-2xl shadow p-6">



          <div className="flex flex-col md:flex-row justify-between gap-5 mb-6">


            <div>

              <h2 className="font-semibold text-lg">
                Order ID
              </h2>

              <p className="text-gray-500 text-sm">
                {order?._id}
              </p>


              <p className="text-gray-500 mt-2">
                Date: {new Date(order?.createdAt).toLocaleDateString()}
              </p>

            </div>



            <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full h-fit font-semibold">
              {order?.orderStatus}
            </span>


          </div>





          <hr />






          <h2 className="text-xl font-semibold mt-6 mb-4">
            Products
          </h2>




          {
            order?.products?.map((item,index)=>(

              <div
                key={index}
                className="flex justify-between items-center bg-gray-50 p-4 rounded-xl mb-3"
              >

                <div>

                  <p className="font-medium">
                    {item.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>

                </div>


                <p className="font-semibold">
                  Rs {item.price}
                </p>


              </div>

            ))
          }







          <hr className="my-6"/>






          <h2 className="text-xl font-semibold mb-6">
            Order Tracking
          </h2>




          <div className="space-y-5">


            {
              orderSteps.map((step,index)=>(


                <div
                  key={step}
                  className="flex items-center gap-4"
                >


                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold
                    ${
                      index <= currentStep
                      ? "bg-black"
                      : "bg-gray-300"
                    }`}
                  >

                    {index + 1}

                  </div>



                  <p
                    className={`font-semibold ${
                      index <= currentStep
                      ? "text-black"
                      : "text-gray-400"
                    }`}
                  >

                    {step}

                  </p>



                </div>


              ))
            }


          </div>








          <hr className="my-6"/>







          <h2 className="text-xl font-semibold mb-4">
            Shipping Address
          </h2>




          <div className="bg-gray-50 rounded-xl p-4">

            <p>
              {order?.shippingAddress?.address}
            </p>

            <p>
              {order?.shippingAddress?.city}
            </p>

            <p>
              {order?.shippingAddress?.phone}
            </p>

          </div>







          <hr className="my-6"/>







          <h2 className="text-xl font-semibold mb-4">
            Payment Information
          </h2>




          <div className="space-y-3">



            <div className="flex justify-between">

              <span className="font-medium">
                Payment Method
              </span>

              <span>
                {order?.paymentMethod}
              </span>

            </div>




            <div className="flex justify-between">

              <span className="font-medium">
                Payment Status
              </span>

              <span>
                {order?.paymentStatus}
              </span>

            </div>



          </div>







          <div className="border-t mt-6 pt-5 flex justify-between text-xl">


            <span className="font-bold">
              Total
            </span>


            <span className="font-bold">
              Rs {order?.finalTotal}
            </span>


          </div>




        </div>


      </div>


    </section>

  );

};


export default OrderDetails;