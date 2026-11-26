"use client";

import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Background */}
      <Image
        src="/stadium.jpg"
        alt="bg"
        fill
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Card */}
      <div className="relative w-[420px] backdrop-blur-xl bg-[#0a1a3a]/70 p-8 rounded-2xl border border-yellow-500/20">

        <h2 className="text-center text-3xl font-bold text-yellow-400 mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="text-gray-300 text-sm">Email</label>
          <input
            type="email"
            placeholder="Email"
            className="w-full mt-1 p-3 rounded-lg bg-white/20 text-white outline-none"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="text-gray-300 text-sm">Password</label>
          <input
            type="password"
            placeholder="Password"
            className="w-full mt-1 p-3 rounded-lg bg-white/20 text-white outline-none"
          />
        </div>

        <div className="flex justify-between text-xs text-gray-300 mb-4">
          <span>Remember me</span>
          <span className="cursor-pointer">Forgot Password?</span>
        </div>

        {/* Button */}
        <button className="w-full py-3 bg-yellow-500 text-black rounded-lg font-semibold hover:scale-105 transition">
          Login
        </button>

        {/* Divider */}
        <div className="text-center text-gray-400 my-4">OR</div>

        {/* Google */}
        <button className="w-full py-3 border border-yellow-500 text-white rounded-lg">
          Login with Google
        </button>

        <p className="text-center text-gray-400 mt-4 text-sm">
          Don't have an account?{" "}
          <Link href="/register" className="text-yellow-400">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}