import Hero from "../components/home.jsx/Hero";
import Categories from "../components/home.jsx/Categories";
import FeaturedProducts from "../components/home.jsx/FeaturedProducts";
import BestSellers from "../components/home.jsx/BestSellers";
import NewArrivals from "../components/home.jsx/NewArrivals";
import OfferBanner from "../components/home.jsx/OfferBanner";
import Testimonials from "../components/home.jsx/Testimonials";
import Newsletter from "../components/home.jsx/NewsLetter";
import WhyChooseUs from "../components/home.jsx/WhyChooseUs"
const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <BestSellers />
      <NewArrivals />
      <OfferBanner />
      <Testimonials />
      <Newsletter />
      <WhyChooseUs/>
    </>
  );
};

export default Home;