import React from "react";

const AboutPage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px" }}>ℹ️ About ShoeMart</h1>
      <p style={{ fontSize: "18px" }}>
        Founded in 2005, ShoeMart has become one of the leading shoe retailers 
        in the region. With more than 50 outlets and an online store, we are 
        committed to providing quality footwear at affordable prices.
      </p>

      <h2 style={{ marginTop: "25px" }}>🏆 Why Choose Us?</h2>
      <ul style={{ fontSize: "18px" }}>
        <li>Wide range of international and local brands</li>
        <li>Affordable pricing with seasonal sales</li>
        <li>Comfortable and durable footwear</li>
        <li>Customer satisfaction is our top priority</li>
      </ul>
    </div>
  );
};

export default AboutPage;
