import React from "react";

const Cart = () => {
  return (
    <div className="wrapper">
      <div className="cart-page-container">
        <div className="cart-container">
          <h2>Your Cart</h2>
          <div className="cart-item">
            <img src="image" alt="image" />
            <div className="cart-item-details">
              <h3>Image title</h3>
              <p>Price: $20</p>
              <div>
                <input type="number" min={1} />
                <button>Update</button>
                <button>Remove</button>
              </div>
            </div>
          </div>
          <div className="cart-total">
            <p>Total: $20</p>
          </div>
          <button className="back-button">Back to Shop</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
