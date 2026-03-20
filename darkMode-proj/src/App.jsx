import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "./component/Footer";

export default function App() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const [products, setProducts] = useState([]);


 
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=16");
        setProducts(res.data.products);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProducts();
  }, []);


  return (
    <div className="min-h-screen transition duration-300 bg-white dark:bg-gray-900 text-black dark:text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 shadow bg-green-400 dark:bg-gray-800">
        <h1 className="text-xl font-bold">My Shop</h1>

        <div className="flex gap-4 items-center">
          <a href="#" className="hover:text-blue-500">
            Home
          </a>
          <a href="#" className="hover:text-blue-500">
            Products
          </a>
          <a href="#" className="hover:text-blue-500">
            Contact
          </a>


          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded bg-black text-white dark:bg-white dark:text-black"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl shadow-lg bg-gray-100 dark:bg-gray-800 hover:scale-105 transition"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-40 object-cover rounded-lg"
            />

            <h2 className="text-lg font-semibold mt-2">{item.title}</h2>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              {item.description.slice(0, 60)}...
            </p>

            <p className="font-bold mt-2 text-blue-500">₹ {item.price}</p>

            <button
              className="mt-3 w-full py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
