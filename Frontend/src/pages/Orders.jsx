import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Orders = () => {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const fetchOrders = async () => {

    try {

      setLoading(true);

      const response = await API.get("/orders/my-orders");

      setOrders(response.data.orders || []);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Failed to load orders"
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {
    fetchOrders();
  }, []);



  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">
          Loading Orders...
        </p>
      </section>
    );
  }



  return (

    <section className="min-h-screen bg-gray-50 py-20 px-6">

      <div className="max-w-6xl mx-auto">


        <h1 className="text-4xl font-bold mb-10">
          My Orders
        </h1>



        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}



        {
          orders.length === 0 ? (

            <div className="bg-white rounded-xl shadow p-8">

              <h2 className="text-2xl font-semibold mb-4">
                Order History
              </h2>

              <p className="text-gray-600">
                You haven't placed any orders yet.
              </p>

            </div>


          ) : (


            <div className="space-y-6">


              {
                orders.map((order) => (

                  <div
                    key={order._id}
                    className="bg-white rounded-xl shadow p-6"
                  >


                    <div className="flex flex-col md:flex-row justify-between mb-5">


                      <div>

                        <h2 className="font-semibold text-lg">
                          Order ID:
                        </h2>

                        <p className="text-sm text-gray-500">
                          {order._id}
                        </p>

                      </div>



                      <span className="mt-3 md:mt-0 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full h-fit">
                        {order.orderStatus}
                      </span>


                    </div>




                    <div className="border-t pt-4">

                      <h3 className="font-semibold mb-3">
                        Products
                      </h3>


                      {
                        order.products?.map((item, index) => (

                          <div
                            key={index}
                            className="flex justify-between bg-gray-50 p-3 rounded-lg mb-2"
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


                    </div>




                    <div className="border-t mt-5 pt-4 flex justify-between">

                      <span className="font-semibold">
                        Total:
                      </span>

                      <span className="font-bold">
                        Rs {order.finalTotal}
                      </span>


                    </div>



                    {/* View Details Button */}

                    <button
                      onClick={() => navigate(`/order/${order._id}`)}
                      className="mt-5 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
                    >
                      View Details
                    </button>



                  </div>


                ))
              }


            </div>


          )
        }



      </div>


    </section>

  );

};


export default Orders;