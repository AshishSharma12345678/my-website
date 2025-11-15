import Layout from "../components/Layout";

export default function Contact() {
  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-5">Contact Us</h1>
      <p className="mb-8">
        We'd love to hear from you! Fill out the form below or reach us via email/phone.
      </p>

      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="p-3 border rounded"
          rows={5}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-800 transition"
        >
          Send Message
        </button>
      </form>
    </Layout>
  );
}
