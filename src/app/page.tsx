import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px" }}>👟 Welcome to ShoeMart</h1>

      <img
        src="/shoes.jpg"
        alt="Shoes Collection"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "10px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌟 Our Mission</h2>
        <p style={{ fontSize: "18px" }}>
          At ShoeMart, we provide high-quality and stylish shoes for men, women, 
          and kids. Whether it's sports, casual, or formal, we bring the perfect 
          pair for every occasion.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🛒 Featured Categories</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Sports Shoes</li>
          <li>Formal Leather Shoes</li>
          <li>Casual Sneakers</li>
          <li>Kids’ Collection</li>
          <li>Seasonal Discounts</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
