import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Signup() {
  return (
    <div>
      <Navbar />

      <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-6">
            Create Account
          </h1>

          <label className="block mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <label className="block mb-2">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <label className="block mb-2">Password</label>
          <input
            type="password"
            placeholder="Create password"
            className="w-full border p-3 rounded-lg mb-6"
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
            Sign Up
          </button>

          <p className="text-center mt-4 text-gray-600">
            Already have an account? Login
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Signup;