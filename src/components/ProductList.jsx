import React, { useEffect } from "react";
// import { useEffect } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/shopCart/productSlice";
import { addToCart } from "../features/shopCart/cartSlice";

const ProductList = () => {
  const { items: products, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <div>Loading...</div>;
  }
  if (status === "failed") {
    return <div>Error fetching products</div>;
  }
  
  return (
    <>
      <Navbar />
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>
              {product.title.length > 20
                ? `${product.title.slice(0, 20)}...`
                : product.title}
            </h3>
            <p>Price : {product.price}</p>
            <button onClick={()=>dispatch(addToCart(product))} >Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;
