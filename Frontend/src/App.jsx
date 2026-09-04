import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";
import Reviews from "./pages/Reviews";
import ShippingPolicy from "./pages/ShippingPolicy";
import Addresses from "./pages/Addresses";
import Orders from "./pages/Orders";
import EditProfile from "./pages/EditProfile";
import OrderDetails from "./pages/OrderDetails";
import Checkout from "./pages/Checkout";

import ReturnPolicy from "./pages/RetrunPolicy";
import FAQ from "./pages/FAQ";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProducts from "./admin/AdminProduct";
import AdminAddProduct from "./admin/AdminAddProduct";
import AdminProductDetails from "./admin/AdminProductDetails";
import ManageProduct from "./admin/ManageProduct";
import AdminOrders from "./admin/AdminOrders";
import AdminOrderDetails from "./admin/AdminOrderDetails";
import AdminCoupons from "./admin/AdminCoupons";
import AdminUsers from "./admin/AdminUsers";



import ProtectedRoute from "./routes/ProtectedRoute";


function Layout() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/admin/login";

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Other Pages */}
        <Route path="/reviews" element={<Reviews />} />

        <Route
          path="/shipping-policy"
          element={<ShippingPolicy />}
        />

        {/* Product */}
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected User Routes */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute role="user">
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute role="user">
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute role="user">
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/addresses"
          element={
            <ProtectedRoute role="user">
              <Addresses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute role="user">
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order/:id"
          element={
            <ProtectedRoute role="user">
              <OrderDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute role="user">
              <EditProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute role="user">
              <Checkout />
            </ProtectedRoute>
          }
        />

        {/* Admin Authentication */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Products */}
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute role="admin">
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        {/* Admin Add Product */}
        <Route
          path="/admin/products/add"
          element={
            <ProtectedRoute role="admin">
              <AdminAddProduct />
            </ProtectedRoute>
          }
        />

        {/* Admin Product Details */}
        <Route
          path="/admin/products/:id"
          element={
            <ProtectedRoute role="admin">
              <AdminProductDetails />
            </ProtectedRoute>
          }
        />

        {/* Admin Manage Product */}
        <Route
          path="/admin/products/:id/manage"
          element={
            <ProtectedRoute role="admin">
              <ManageProduct />
            </ProtectedRoute>
          }
        />


            <Route
         path="/admin/orders"
           element={
          <ProtectedRoute role="admin">
           <AdminOrders />
           </ProtectedRoute>
  }
/>


           <Route
             path="/admin/orders/:id"
                element={
             <ProtectedRoute role="admin">
            <AdminOrderDetails />
            </ProtectedRoute>
  }
/>              
         <Route
        path="/admin/coupons"
     element={
     <ProtectedRoute role="admin">
      <AdminCoupons />
    </ProtectedRoute>
  }
/>    
{/* Admin Users */}
<Route
  path="/admin/users"
  element={
    <ProtectedRoute role="admin">
      <AdminUsers />
    </ProtectedRoute>
  }
/>       


<Route
  path="/return-policy"
  element={<ReturnPolicy />}
/>


<Route
  path="/faq"
  element={<FAQ />}
/>
  

          



      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return <Layout />;
}

export default App;