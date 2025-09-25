"use client";
import { useState } from "react";

export default function CartPage() {
  // shuru me sample products
  const [cart, setCart] = useState([
    { id: 1, name: "iPhone 15", price: 1200, qty: 1 },
    { id: 2, name: "Dell Laptop", price: 1500, qty: 2 },
  ]);

  // qty update karne ka function
  const updateQty = (id: number, change: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + change) }
          : item
      )
    );
  };

  // total price
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center">Cart khali hai</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border p-4 rounded-lg shadow"
            >
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQty(item.id, -1)}
                  className="px-2 py-1 bg-gray-300 rounded"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, 1)}
                  className="px-2 py-1 bg-gray-300 rounded"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <p className="font-bold">${item.price * item.qty}</p>
            </div>
          ))}

          {/* Total */}
          <div className="text-right text-xl font-bold mt-4">
            Total: ${total}
          </div>

          {/* Checkout Button */}
          <div className="text-center">
            <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
