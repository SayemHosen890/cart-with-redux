import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  applyTempItems,
  removeFromCart,
  updateTempQuantity,
} from "../features/shopCart/cartSlice";

const Cart = () => {
  const {
    items: cartItems,
    totalPrice,
    tempItems,
  } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  

  const handleChangeQuantity = (id, quantity) => {
    // console.log("Quantity changed:", id, quantity);
    dispatch(updateTempQuantity({ id, quantity }));
  };

  const handleUpdateProduct = (id) => {
    // tempItems.forEach((item) => {
    //  console.log("Updating item:", item.id , item.quantity);
      // dispatch(applyTempItems(id));
    // }); 
    dispatch(applyTempItems(id));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="wrapper">
      <div className="cart-page-container">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
          <h2>Your Cart is Empty</h2>
          <button onClick={() => navigate("/")}>
            Back to Home
          </button>
          </div>
        ):
        (<div className="cart-container">
          <h2>Your Cart</h2>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>Price: ${item.price.toFixed(2)}</p>
                <div>
                  <input
                    type="number"
                    min={1}
                    value={
                      tempItems.find((tempItem) => tempItem.id === item.id)
                        ?.quantity || item.quantity
                    }
                    onChange={(e) =>
                      handleChangeQuantity(item.id, parseInt(e.target.value))
                    }
                  />
                  <button onClick={()=>handleUpdateProduct(item.id)}> Update </button>
                  <button onClick={() => handleRemoveItem(item.id)} key={item.id}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <p>Total: ${totalPrice.toFixed(2)}</p>
          </div>
          <button className="back-button" onClick={() => navigate("/")}>
            Back to Shop
          </button>
        </div>)}
      </div>
    </div>
  );
};

export default Cart;
