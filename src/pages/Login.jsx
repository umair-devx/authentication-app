import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-700 flex justify-center items-center px-4">

      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 w-full max-w-md shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white">
          Welcome Back 👋
        </h1>

        <p className="text-gray-300 text-center mt-2 mb-8">
          Login to continue
        </p>

        {/* Email */}

        <div className="relative mb-5">

          <Mail className="absolute left-4 top-4 text-gray-300" size={20} />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-white/20 text-white placeholder-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none border border-transparent focus:border-indigo-400 transition"
          />

        </div>

        {/* Password */}

        <div className="relative mb-4">

          <Lock className="absolute left-4 top-4 text-gray-300" size={20} />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full bg-white/20 text-white placeholder-gray-300 rounded-xl pl-12 pr-12 py-3 outline-none border border-transparent focus:border-indigo-400 transition"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-3 text-white"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>

        </div>

        <div className="flex justify-between items-center text-sm mb-6">

          <label className="flex items-center gap-2 text-gray-300">

            <input type="checkbox" />

            Remember me

          </label>

          <a href="#" className="text-indigo-300 hover:text-white">
            Forgot Password?
          </a>

        </div>

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 transition rounded-xl py-3 text-white font-semibold shadow-lg hover:scale-105 duration-300">

          Login

        </button>

        <div className="flex items-center gap-3 my-6">

          <div className="flex-1 h-[1px] bg-gray-400"></div>

          <span className="text-gray-300">OR</span>

          <div className="flex-1 h-[1px] bg-gray-400"></div>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <button className="bg-white text-gray-700 rounded-xl py-3 font-semibold hover:bg-gray-200 transition">
            Google
          </button>

          <button className="bg-black text-white rounded-xl py-3 font-semibold hover:bg-gray-800 transition">
            GitHub
          </button>

        </div>

        <p className="text-center text-gray-300 mt-8">
          Don't have an account?
          <span className="text-indigo-300 cursor-pointer hover:text-white">
            {" "}
            Sign Up
          </span>
        </p>

      </div>

    </div>
  );
}