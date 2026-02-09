import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import OurServices from "./components/OurServices";
import OurProjects from "./components/OurProjects";
import WhyChooseUs from "./components/WhyChooseUs";
import TheValuedCustomers from "./components/TheValuedCustomers";
import OurCompanyLocations from "./components/OurCompanyLocations";
import About from "./components/About";
import OurCertification from "./components/OurCertification";

import "./App.css";
function App() {
  return (
    <Router>
      <Header />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <AboutUs />
              <OurServices />
              <OurProjects />
              <WhyChooseUs />
              <TheValuedCustomers />
              <OurCompanyLocations />
            </>
          }
        />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<About />} />
        <Route path="/OurCertification" element={<OurCertification/>}/>
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
