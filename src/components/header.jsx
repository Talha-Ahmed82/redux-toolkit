// Navbar.jsx

import CartItemsButton from "./CartItemsButton";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#111",
        color: "#fff",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>My Store</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        <ul
          style={{
            display: "flex",
            gap: "20px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          <li><Link to="/">Home</Link></li>
          {/* <li>Products</li>
          <li>About</li> */}
        </ul>

        {/* Cart Items Button */}
        <CartItemsButton />
      </div>
    </nav>
  );
}