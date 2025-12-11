import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Snowflake, Lock, Mail, User, ShieldCheck } from "lucide-react";
import Header from "@/components/layout/HomeComponent/Header";
import Footer from "@/components/layout/HomeComponent/Footer";

const Login: React.FC = () => {
  const navigate = useNavigate();

  // State
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handle submit (simple logic, navigate directly)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (isAdmin) navigate("/admin/dashboard");
      else navigate("/dashboard");
    }, 500); // short delay for button effect
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-black pt-40">
      <Header/>
      {/* Back to Home */}
      <div className="w-full max-w-[1200px] mb-5 px-4">
        <button
          onClick={() => navigate("/")}
          className="bg-transparent flex justify-center items-center gap-2 text-white border border-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary"
        >
          <Snowflake /> Back to Home
        </button>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-white mb-10 mt-10">
        {isAdmin ? "Admin Portal Login" : "Existing Customer Login"}
      </h1>

      {/* Blurred Form Box */}
      <div className="w-[500px] bg-[#1b2231]/70 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-10 mb-40">

        {/* Role Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-black p-1 rounded-lg inline-flex w-full relative">
            <button
              type="button"
              onClick={() => setIsAdmin(false)}
              className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                !isAdmin
                  ? "bg-[#0f131b] text-primary shadow-sm ring-1 ring-black ring-opacity-5"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <User className="w-4 h-4 mr-2" /> Customer
            </button>
            <button
              type="button"
              onClick={() => setIsAdmin(true)}
              className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                isAdmin
                  ? "bg-[#0f131b] text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <ShieldCheck className="w-4 h-4 mr-2" /> Admin
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <label className="font-semibold text-sm mb-1 block text-white">Email address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/20 text-white text-sm placeholder-gray-300 border border-white/30 rounded-md px-10 py-3 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <label className="font-semibold text-sm mb-1 block text-white">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/20 text-white text-sm placeholder-gray-300 border border-white/30 rounded-md px-10 py-3 focus:outline-none"
              required
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="mt-1"
            />
            <p className="text-sm text-gray-200">Remember me</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-full text-sm font-semibold"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : isAdmin ? "Login to Admin Dashboard" : "Sign In"}
          </button>
        </form>

        {/* Signup Link */}
        {!isAdmin && (
          <p className="text-center text-sm mt-6 text-gray-300">
            Don’t have an account?
            <span
              className="font-medium ml-1 cursor-pointer"
              onClick={() => navigate("/new-customer")}
            >
              <span className="text-white underline">Create Account</span> here
            </span>
          </p>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default Login;
