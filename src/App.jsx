import { Routes, Route } from 'react-router-dom';

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ImpactStats from "./components/ImpactStats";
import FeaturedProducts from "./components/FeaturedProducts";
import MeetTheMakers from "./components/MeetTheMakers";
import Footer from "./components/Footer";
import Auth from "./pages/Auth";
import About from "./pages/About";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories />
              <ImpactStats />
              <FeaturedProducts />
              <MeetTheMakers />
              <Footer />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </>
  );
}

