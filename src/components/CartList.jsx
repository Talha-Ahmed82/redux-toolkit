import React, { use } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useState,useEffect } from "react";
import { deletecart, deleteItem } from "../redux/slice";
import { useNavigate } from "react-router-dom";

const CartList = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [cartItems, setCartItems] = useState(cartSelector);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => item.quantity ? total + item.price * item.quantity : total + item.price,
    0,
  );

  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;

    const cartTemItems = cartSelector.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });
    setCartItems(cartTemItems);
  };

  const handlePlaceOrder = () => {
    localStorage.clear();
    dispatch(deletecart());
    alert("Order placed successfully!");
    navigate("/");
  }

  return (
    <>
    <div className="min-h-screen bg-gray-600 p-6">
      {/* Heading Section */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-4xl font-bold text-gray-800">Shopping Cart</h1>

        <div className="bg-gray-700 px-6 py-3 rounded-xl shadow-md">
          <span className="text-lg font-semibold text-gray-300">
            Total Items:
          </span>{" "}
          <span className="text-blue-400 font-bold text-xl">
            {cartItems.length}
          </span>
        </div>
      </div>

      {/* Cart Items */}
      {cartItems.length > 0 ? (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="w-full h-60 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                />
              </div>

              {/* Product Details */}
              <div className="p-5 flex flex-col gap-3">
                <h2 className="text-xl font-bold text-gray-800 line-clamp-1">
                  {item.title}
                </h2>

                <p className="text-gray-300 text-sm">
                  Brand:{" "}
                  <span className="font-semibold text-gray-100">
                    {item.brand}
                  </span>
                </p>

                <input
                  type="number"
                  onChange={(e) => {
                    manageQuantity(item.id, e.target.value);
                  }}
                  placeholder="Quantity"
                  value={item.quantity?item.quantity:1}
                  min="1"
                  className="bg-gray-600 text-gray-100 placeholder:text-gray-500 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <p className="text-2xl font-bold text-blue-400">
                  ${item.quantity ? (item.price * item.quantity).toFixed(2) : item.price.toFixed(2)}
                </p>

                {/* Remove Button */}
                <button
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition-all duration-300"
                  onClick={() => dispatch(deleteItem(item))}
                >
                  Remove From Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[50vh]">
          <p className="text-2xl font-semibold text-gray-500">
            Your cart is empty.
          </p>
        </div>
      )}

      {/* Total Price */}
      {cartItems.length > 0 && (
        <div className="max-w-6xl mx-auto mt-10 flex justify-end">
          <div className="bg-gray-700 shadow-lg rounded-2xl px-8 py-5">
            <h2 className="text-2xl font-bold text-gray-800">
              Total Price:{" "}
              <span className="text-green-400">${totalPrice.toFixed(2)}</span>
            </h2>
          </div>
        </div>
      )}
      <div className="max-w-6xl mx-auto mt-4 flex justify-end">
          <button
            className="bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300"
            onClick={handlePlaceOrder}
          >
            Checkout
          </button>
        </div>
    </div>
    </>
  );
};

export default CartList;
