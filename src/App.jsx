// App.jsx

import Navbar from "./components/header";
import ProductCard from "./components/product";
import { useDispatch } from "react-redux";
import { deletecart } from "./redux/slice";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import CartList from "./components/CartList";

export default function App() {
  const dispatch = useDispatch();
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductCard />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
