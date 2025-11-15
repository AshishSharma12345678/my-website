import Layout from "../components/Layout";
import Image from "next/image";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-6xl font-bold mb-5">
          Welcome to 💎 Ashish Jewellery
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-300 mb-8">
          Discover exquisite jewellery, crafted with perfection. Explore our
          collection and shine every day!
        </p>
        <a
          href="/jewellery"
          className="inline-block px-8 py-4 bg-purple-600 text-white rounded-full text-lg font-semibold hover:bg-purple-800 transition-transform transform hover:scale-105"
        >
          Shop Now
        </a>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-10 py-20 text-center">
        <div className="p-5 border rounded hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-2">Frontend</h2>
          <p>Beautiful and interactive interface for smooth shopping.</p>
        </div>
        <div className="p-5 border rounded hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-2">Backend</h2>
          <p>Secure and fast system to handle orders and payments.</p>
        </div>
        <div className="p-5 border rounded hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-2">Customer Support</h2>
          <p>Reach us anytime via contact form or WhatsApp for quick help.</p>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="py-20">
        <h2 className="text-4xl font-bold text-center mb-10">
          Featured Products
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          <div className="border p-5 rounded hover:scale-105 transition">
            <Image
              src="/jewel1.JPG"
              alt="Gold Necklace"
              width={300}
              height={300}
              className="rounded-lg mx-auto"
            />
            <h3 className="text-2xl font-semibold mt-4">Gold Necklace</h3>
            <p className="text-gray-400 mt-1">₹14,999</p>
          </div>
          <div className="border p-5 rounded hover:scale-105 transition">
            <Image
              src="/jewel2.JPG"
              alt="Diamond Ring"
              width={300}
              height={300}
              className="rounded-lg mx-auto"
            />
            <h3 className="text-2xl font-semibold mt-4">Diamond Ring</h3>
            <p className="text-gray-400 mt-1">₹25,500</p>
          </div>
          <div className="border p-5 rounded hover:scale-105 transition">
            <Image
              src="/jewel3.JPG"
              alt="Silver Bracelet"
              width={300}
              height={300}
              className="rounded-lg mx-auto"
            />
            <h3 className="text-2xl font-semibold mt-4">Silver Bracelet</h3>
            <p className="text-gray-400 mt-1">₹8,299</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
