import Link from "next/link";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "bg-black text-white" : "bg-white text-black"}>
      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 shadow-md">
        <div className="flex gap-4 font-bold text-xl">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/jewellery">Jewellery</Link>
          <Link href="/cart">Cart</Link>
          <Link href="/login">Login</Link>
          <Link href="/logout">Logout</Link>
        </div>
        <button
          className="px-4 py-2 border rounded"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      {/* Page Content */}
      <main className="p-10">{children}</main>

      {/* Footer */}
      <footer className="text-center p-5 mt-10 border-t">
        © 2025 My Jewellery Shop
      </footer>
    </div>
  );
}
