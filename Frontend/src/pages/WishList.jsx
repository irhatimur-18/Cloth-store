const Wishlist = () => {


  const wishlistItems = [
    {
      id: 1,
      name: "Premium Hoodie",
      price: "$59",
      image: "https://via.placeholder.com/300"
    },
    {
      id: 2,
      name: "Designer Jacket",
      price: "$89",
      image: "https://via.placeholder.com/300"
    }
  ];



  return (

    <section className="py-20 px-6">


      <div className="max-w-7xl mx-auto">


        <h1 className="text-4xl font-bold text-center">
          My Wishlist
        </h1>



        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">


          {
            wishlistItems.map((item)=>(

              <div
                key={item.id}
                className="bg-white rounded-xl shadow p-5"
              >


                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover rounded-lg"
                />



                <h2 className="text-xl font-semibold mt-4">
                  {item.name}
                </h2>



                <p className="text-gray-600 mt-2">
                  {item.price}
                </p>



                <button
                  className="mt-5 w-full bg-black text-white py-3 rounded-full"
                >
                  Add To Cart
                </button>



              </div>

            ))
          }


        </div>


      </div>


    </section>

  );
};


export default Wishlist;