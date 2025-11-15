import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-black text-black dark:text-white">
        <h1 className="text-5xl font-bold mb-4">ℹ️ About</h1>
        <p className="text-xl max-w-xl text-center">
          This is a jewellery website showcasing beautiful collections of rings, necklaces, and bracelets. 
        </p>
      </div>
    </>
  );
}
