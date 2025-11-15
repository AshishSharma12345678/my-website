import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 px-6 py-4 bg-gray-900 text-white sticky top-0">
      <Link href="/">🏠 Home</Link>
      <Link href="/about">ℹ️ About</Link>
      <Link href="/contact">📞 Contact</Link>
      <Link href="/jewellery">💎 Jewellery</Link>
      <Link href="/cart">🛒 Cart</Link>
      <Link href="/login">🔑 Login</Link>
      <Link href="/logout">🚪 Logout</Link>
    </nav>
  );
}
