import { useState, useEffect } from "react";
import Image from "next/image";

const products = [
  { id: 1, name: "Gold Necklace", price: "₹14,999", image: "/jewel1.JPG" },
  { id: 2, name: "Diamond Ring", price: "₹25,500", image: "/jewel2.JPG" },
  { id: 3, name: "Silver Bracelet", price: "₹8,299", image: "/jewel3.JPG" },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const testUser = { email: "user@example.com", password: "1234" };

  const handleLogin = () => {
    if (loginEmail === testUser.email && loginPassword === testUser.password) {
      setLoggedIn(true);
      alert("Login Successful!");
    } else {
      alert("Invalid email or password");
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"} min-h-screen`}>
      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-2xl font-bold">💎 My Jewellery</h1>
        <div className="flex items-center gap-4">
          <a href="/home" className="hover:text-purple-600 transition">Home</a>
          <a href="/about" className="hover:text-purple-600 transition">About</a>
          <a href="/contact" className="hover:text-purple-600 transition">Contact</a>
          <a href="/jewellery" className="hover:text-purple-600 transition">Jewellery</a>
          <a href="/cart" className="hover:text-purple-600 transition">Cart</a>
          {!loggedIn ? (
            <button onClick={() => setLoggedIn(false)} className="px-4 py-2 bg-purple-600 rounded-full hover:bg-purple-800 transition text-white">Login</button>
          ) : (
            <button onClick={() => setLoggedIn(false)} className="px-4 py-2 bg-red-600 rounded-full hover:bg-red-800 transition text-white">Logout</button>
          )}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 border rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400 dark:from-gray-700 dark:to-gray-900">
        <h1 className="text-5xl font-bold mb-5">Premium Jewellery, Crafted for You</h1>
        <p className="text-xl mb-8">Discover exclusive designs and order online easily.</p>
        <a
          href="/jewellery"
          className="px-8 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-800 transition"
        >
          See Collection
        </a>
      </section>

      {/* About Section */}
      <section className="py-20 px-10 text-center md:text-left">
        <h2 className="text-4xl font-semibold mb-5">About Us</h2>
        <p className="max-w-3xl mx-auto md:mx-0">
          We craft exquisite jewellery that combines tradition and modern design. Our pieces are made with love, care, and premium materials.
        </p>
      </section>

      {/* Login Section */}
      {!loggedIn && (
        <section className="py-10 px-10 text-center">
          <h2 className="text-3xl font-semibold mb-5">Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            className="px-4 py-2 rounded border mb-2 w-full max-w-xs"
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            className="px-4 py-2 rounded border mb-2 w-full max-w-xs"
          />
          <button
            onClick={handleLogin}
            className="px-6 py-2 bg-purple-600 rounded-full hover:bg-purple-800 transition text-white"
          >
            Login
          </button>
        </section>
      )}

      {/* Product Preview Section */}
      <section className="py-20 px-10">
        <h2 className="text-4xl font-semibold text-center mb-14">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((item) => (
            <div
              key={item.id}
              className="border border-gray-300 dark:border-gray-700 rounded-xl p-5 text-center hover:scale-105 transition"
            >
              <Image src={item.image} alt={item.name} width={300} height={300} className="rounded-lg mx-auto" />
              <h2 className="text-2xl font-semibold mt-4">{item.name}</h2>
              <p className="text-gray-500 dark:text-gray-300 text-xl mt-1">{item.price}</p>
              <button className="mt-4 px-6 py-2 bg-purple-600 rounded-full hover:bg-purple-800 transition text-white">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
