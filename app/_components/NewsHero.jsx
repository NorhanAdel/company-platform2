"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function NewsHero({ news }) {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="relative h-[420px] rounded-3xl overflow-hidden">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover"
        />
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            isDark ? "bg-black/50" : "bg-black/40"
          }`}
        />
      </div>

      <h1
        className={`text-3xl font-bold leading-relaxed transition-colors duration-300 ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        {news.title}
      </h1>

      <p
        className={`leading-relaxed transition-colors duration-300 ${
          isDark ? "text-gray-300" : "text-gray-600"
        }`}
      >
        {news.description}
      </p>
    </motion.div>
  );
}
