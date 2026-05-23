// CartItemsButton.jsx
import {useSelector} from "react-redux";
import { Link } from "react-router-dom";

export default function CartItemsButton() {
    const selector = useSelector((state)=>state.cart.items)
    console.log(selector.length);
  return (
   <Link to="/cart" className="relative">
     <button
      style={{
        background: "#ff9800",
        color: "#fff",
        border: "none",
        padding: "10px 18px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "bold",
      }}
    >
      Cart {selector.length?selector.length:0}
    </button>
    </Link>
  );
}