// // ProductCard.jsx

// import { useEffect } from "react";
// import CartButton from "./cartbutton";
// import DeleteCartButton from "./deletebutton";
// import { useDispatch } from "react-redux";
// import { useSelector } from "react-redux";
// import { fetchProducts } from "../redux/ProductSlice";

// export default function ProductCard() {
//   const dispatch = useDispatch();
//  useEffect(() => {
//     // Fetch products when the component mounts
//     dispatch(fetchProducts());
//   }, []);
//   const selector = useSelector((state) => state.products.items);
//   console.log(`Selector: ${JSON.stringify(selector)}`);

//   return (
//     <div
//       style={{
//         width: "300px",
//         border: "1px solid #ddd",
//         borderRadius: "10px",
//         padding: "15px",
//         boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
//       }}
//     >
//       <img
//         src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
//         alt="product"
//         style={{
//           width: "100%",
//           height: "200px",
//           objectFit: "cover",
//           borderRadius: "10px",
//         }}
//       />

//       <h3>Smart Watch</h3>

//       <p>
//         This is a simple smart watch product card made with React JSX.
//       </p>

//       <CartButton />
//       <DeleteCartButton />
//     </div>
//   );
// }

// Product.jsx

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/ProductSlice";
import { addItem, deleteItem } from "../redux/slice";
import { createSelector } from "@reduxjs/toolkit";

export default function Product() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);

  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {products?.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3>{product.title}</h3>

          <p>{product.description}</p>

          <h4>${product.price}</h4>

          <div style={{ display: "flex", gap: "10px" }}>
            {cartSelector.find((cartItem) => cartItem?.id === product.id) ? (
              <button
                onClick={() => {
                  dispatch(deleteItem(product));
                }}
                className="bg-red-500 text-white border-none px-5 py-3 rounded-lg cursor-pointer text-base hover:bg-red-600 transition-all duration-300"
              >
                Remove From Cart
              </button>
            ) : (
              <button
                onClick={() => {
                  dispatch(addItem(product));
                }}
                className="bg-blue-500 text-white border-none px-5 py-3 rounded-lg cursor-pointer text-base hover:bg-blue-600 transition-all duration-300"
              >
                Add To Cart
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
