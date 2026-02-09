import React from "react";
import "./OurCertification.css";

const OurCertification = () => {
  return (
    <section id="certification" className="cert-section">
      <div className="cert-container">

        {/* Heading */}
        <h2 className="cert-main-title">Our Certifications & Awards</h2>

        <div className="cert-wrapper">
          {/* LEFT TEXT */}
          <div className="cert-text">
            <h3>Certifications</h3>

            <p>
              We, <strong>Padmatech Industries Pvt Ltd</strong>, are known in the
              market for our dedication to quality and upholding its virtues.
              Our certifications and awards speak the story of our success in
              the industrial sector.
            </p>

            <p>
              We are a certified <strong>ISO 9001:2015</strong>,
              <strong> DIN EN ISO 3834-2 PED approved</strong>,
              <strong> ASME U-Stamp</strong>,
              <strong> ISO 14001:2015</strong> and
              <strong> ISO 45001:2018</strong> company, reflecting our
              commitment to delivering superior quality products.
            </p>

            <p>
              These recognitions are not merely achievements but a result of
              the continuous efforts of our dedicated employees and the trust
              of our valued customers.
            </p>
          </div>

          {/* RIGHT IMAGE GRID */}
          <div className="cert-image-grid">
            <div className="cert-box">
              <img src="/Images/certificate1.jpg" alt="Certificate 1" />
            </div>
            <div className="cert-box">
              <img src="/Images/certificate2.jpg" alt="Certificate 2" />
            </div>
            <div className="cert-box">
              <img src="/Images/certificate3.jpg" alt="Certificate 3" />
            </div>
            <div className="cert-box">
              <img src="/Images/certificate4.jpg" alt="Certificate 4" />
            </div>
            <div className="cert-box">
              <img src="/Images/certificate5.jpg" alt="Certificate 5" />
            </div>
            <div className="cert-box">
              <img src="/Images/certificate6.jpg" alt="Certificate 6" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default OurCertification;
