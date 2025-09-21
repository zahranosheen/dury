export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-lg text-center mb-6">
        Have questions or want to reach out? We’d love to hear from you!
      </p>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-2 border rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="font-semibold">Or visit us at:</p>
        <p>123 Book Street, Knowledge City Chiniot</p>
        <p>Email:zahranosheen865@gmail.com</p>
        <p>Phone:0317-0145512</p>
      </div>
    </div>
  );
}
