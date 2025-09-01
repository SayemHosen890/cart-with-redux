
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux"; // Add this

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items); // Adjust if your cart state shape is different
  const cartCount = cartItems.length;

  return (
    <nav>
      <h1>Shopping Cart</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart
          {cartCount > 0 && (
            <span style={{ marginLeft: 4, color: "red" }}>({cartCount})</span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
