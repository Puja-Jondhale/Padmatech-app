import React from "react";
import { FiPhone, FiMail } from "react-icons/fi"; // Import phone and mail icons
import "./OurCompanyLocations.css";

const LOCATIONS = [
  {
    name: "Head Office & Factory Unit-I",
    address: "Plot No. 219, Sector No.10, P. C. N. T. D. A, MIDC, Bhosari, Pune – 411026, Maharashtra, India.",
    mobile: ["+91 9146140044", "+91 9822552882"],
    email: [
      "padmatechindustries@gmail.com",
      "marketing1@padmatech.in",
      "marketing@padmatechindustries.com"
    ]
  },
  {
    name: "Factory Unit-II",
    address: "Plot No. 239A, Sector No. 7, P. C. N. T. D. A, MIDC, Bhosari, Pune – 411026, Maharashtra, India.",
    mobile: ["+91 9146140044", "+91 9822552882"],
    email: [
      "padmatechindustries@gmail.com",
      "marketing1@padmatech.in",
      "marketing@padmatechindustries.com"
    ]
  },
  {
    name: "Factory Unit-III",
    address: "Plot No. A-10, Newasa Industrial Area, Village. Shingve Tukai, District – Ahilyanagar 414607, Maharashtra, India.",
    mobile: ["+91 9146140044", "+91 9822552882"],
    email: [
      "padmatechindustries@gmail.com",
      "marketing1@padmatech.in",
      "marketing@padmatechindustries.com"
    ]
  }
];

const Locations = () => {
  return (
    <section className="locations-section" id="locations">
      <h2 className="locations-title">Our Company Locations</h2>
      <div className="locations-container">
        {LOCATIONS.map((location, index) => (
          <div key={index} className="location-card">
            <h3 className="location-name">{location.name}</h3>
            <p className="location-address"><strong>Address:</strong> {location.address}</p>
            
            <div className="location-contact">
              <p><strong>Mobile:</strong></p>
              <ul>
                {location.mobile.map((num, i) => (
                  <li key={i}>
                    <FiPhone className="icon" /> {num}
                  </li>
                ))}
              </ul>

              <p><strong>Email:</strong></p>
              <ul>
                {location.email.map((mail, i) => (
                  <li key={i}>
                    <FiMail className="icon" /> {mail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Locations;
