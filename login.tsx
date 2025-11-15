import Layout from "../components/Layout";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple login simulation
    if (email === "user@example.com" && password === "123456") {
      setMessage("✅ Login successful!");
    } else {
      setMessage("❌ Invalid email or password.");
    }
  };

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-5">Login</h1>
      <form
        onSubmit={handleLogin}
        className="max-w-md mx-auto flex flex-col gap-4"
      >
        <input
          type="email"
          placeholder="Email"
          className="p-3 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-3 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-800 transition">
          Login
        </button>
      </form>
      {message && (
        <p className="text-center mt-4 font-medium text-lg">{message}</p>
      )}
    </Layout>
  );
}
