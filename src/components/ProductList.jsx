import React, { useEffect } from "react";
// import { useEffect } from "react";
import Navbar from "./Navbar";

const ProductList = () => {

useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        console.log(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Navbar />
      <div className="product-list">
        <div className="product-card">
          <img src="image" alt="image" />
          <h3>Product Title</h3>
          <p>Price : 20$</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </>
  );
};

export default ProductList;
