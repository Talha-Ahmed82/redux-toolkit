import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./slice"
import ProductsReducer from "./ProductSlice"

export const store = configureStore({
  reducer: {
           cart: CartReducer,
           products: ProductsReducer,
  },
});

