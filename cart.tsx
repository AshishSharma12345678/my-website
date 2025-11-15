import Layout from "../components/Layout";

const cartItems = [
  { id: 1, name: "Gold Necklace", price: "₹14,999" },
  { id: 2, name: "Diamond Ring", price: "₹25,500" },
];

export default function Cart() {
  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-5">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4 max-w-md mx-auto">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between p-4 border rounded items-center"
            >
              <span>{item.name}</span>
              <span className="font-semibold">{item.price}</span>
            </div>
          ))}
          <button className="w-full px-6 py-3 bg-green-600 text-white rounded hover:bg-green-800 transition">
            Proceed to Checkout
          </button>
        </div>
      )}
    </Layout>
  );
}
