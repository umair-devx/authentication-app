import { useState } from "react";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-700 flex items-center justify-center px-4 ">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

                <h1 className="text-4xl font-bold text-center text-white">
                    Create Account 🚀
                </h1>

                <p className="text-center text-gray-300 mt-2 mb-8">
                    Join us and start your journey
                </p>





                {/* Email */}

                <div className="relative mb-5">
                    <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                        size={20}
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full rounded-xl bg-white/20 py-3 pl-12 pr-4 text-white placeholder-gray-300 outline-none border border-transparent focus:border-indigo-400 transition"
                    />
                </div>

                {/* Password */}

                <div className="relative mb-5">
                    <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                        size={20}
                    />

                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full rounded-xl bg-white/20 py-3 pl-12 pr-12 text-white placeholder-gray-300 outline-none border border-transparent focus:border-indigo-400 transition"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>




                <div>
                    <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
                    >
                        {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                {/* Checkbox */}

                <div className="flex items-center gap-2 mb-6 text-gray-300 text-sm">
                    <input type="checkbox" />
                    <span>
                        I agree to the <a href="#" className="text-indigo-300 hover:text-white">Terms & Conditions</a>
                    </span>
                </div>

                {/* Register Button */}

                <button className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 hover:scale-105">
                    Create Account
                </button>

                {/* Divider */}

                <div className="flex items-center gap-3 my-6">
                    <div className="h-px flex-1 bg-gray-400"></div>
                    <span className="text-gray-300 text-sm">OR</span>
                    <div className="h-px flex-1 bg-gray-400"></div>
                </div>

                {/* Social Buttons */}

                <div className="grid grid-cols-2 gap-4">
                    <button className="rounded-xl bg-white py-3 font-semibold text-gray-700 hover:bg-gray-200 transition">
                        Google
                    </button>

                    <button className="rounded-xl bg-black py-3 font-semibold text-white hover:bg-gray-800 transition">
                        GitHub
                    </button>
                </div>

                {/* Login Link */}

                <p className="mt-8 text-center text-gray-300">
                    Already have an account?
                    <span className="ml-2 cursor-pointer text-indigo-300 hover:text-white">
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}