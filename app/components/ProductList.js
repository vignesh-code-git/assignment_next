// components/ProductList.js
"use client"; // Optional if using client-side features

import React from "react";

export default function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p style={{ textAlign: "center" }}>No products available.</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginTop: "2rem",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            textAlign: "center",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
          />
          <h3 style={{ margin: "0.5rem 0" }}>{product.title}</h3>
          <p style={{ fontWeight: "bold", color: "#333" }}>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
