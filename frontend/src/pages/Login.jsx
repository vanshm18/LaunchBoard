
import { useState } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      console.log("Login successful:", data);

      sessionStorage.setItem("token", data.token);

      alert("Login successful!");
      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-blue-50 flex justify-center items-center px-4 py-8">

      <div className="w-full max-w-md bg-white rounded-2xl p-6 sm:p-8 shadow-sm">

        {/* Logo */}
        <img
          src={logo}
          alt="LaunchBoard Logo"
          className="w-28 h-20 sm:h-1/9 sm:w-1/2 object-contain mx-auto"
        />

        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">
            Welcome Back
          </h1>

          <p className="font-medium text-xs sm:text-sm text-gray-500 mt-2">
            Sign in to continue managing your business
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">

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
              placeholder="Enter your password"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            Sign In →
          </button>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-500 mt-1">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;
