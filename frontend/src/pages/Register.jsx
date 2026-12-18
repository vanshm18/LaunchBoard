import { useState } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,          // ... copies the existing properties of an object into a new object as We don't want to lose the name and email when updating the password
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        {
          method: "POST",             // creating a new user
          headers: {
            "Content-Type": "application/json",       // it tells that we are sending json data
          },
          credentials: "include",                     // tells the browser to include credentials such as cookies in cross-origin requests and accept applicable cookies from the response.
          body: JSON.stringify(formData),             // formData is a Javascript object. so this line converts object into JSON format.
        }
      );

      const data = await response.json();            // backend sends a response in json. so response.json() converts json back to Javascript object. 

      if (!response.ok) {                           //response.ok is a property provided by the Fetch API. true means successful and false means unsuccessful response
        throw new Error(data.message || "Registration failed");
      }

      console.log("Registration successful:", data);

      alert("Account created successfully!");
      navigate("/login");

    } catch (error) {
      console.error("Registration error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-blue-50 flex justify-center items-center px-4 py-8">

      <div className="w-full max-w-md flex flex-col bg-white rounded-2xl p-6 sm:p-8 shadow-sm">

        {/* Logo */}
        <img
          src={logo}
          alt="LaunchBoard Logo"
          className="object-contain object-center w-40 sm:h-1/9 sm:w-1/2 mx-auto"
        />

        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-6">
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">
            Create Account
          </h1>

          <p className="font-medium text-xs sm:text-sm text-gray-500 mt-2">
            Start managing your leads and grow your business
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              minLength={6}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Create Account →
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-1">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;