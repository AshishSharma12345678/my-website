import Navbar from "../components/Navbar";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Gold Necklace",
    price: "₹14,999",
    image: "/jewel1.JPG",
  },
  
];

export default function Jewellery() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black text-white px-10 py-20">
        <h1 className="text-5xl font-bold text-center mb-14">
          💎 My Jewellery Collection
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((item) => (
            <div
              key={item.id}
              className="border border-gray-700 rounded-xl p-5 text-center hover:scale-105 transition"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={300}
                height={300}
                className="rounded-lg mx-auto"
              />

              <h2 className="text-2xl font-semibold mt-4">{item.name}</h2>
              <p className="text-gray-300 text-xl mt-1">{item.price}</p>

              <button className="mt-4 px-6 py-2 bg-purple-600 rounded-full hover:bg-purple-800">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
