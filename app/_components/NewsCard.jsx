"use client";

import Link from "next/link";
import { useTheme } from "../context/ThemeContext";

export default function NewsCard({ news }) {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  return (
    <Link href={`/news/${news.id}`}>
      <div
        className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer h-[400px]
          ${
            isDark
              ? "bg-gray-800 border-gray-700 hover:shadow-black/40 hover:bg-gray-700"
              : "bg-white border-gray-300 hover:shadow-xl"
          }`}
      >
        <div className="relative h-56">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />

          <div
            className={`absolute bottom-4 right-4 rounded-xl px-3 py-2 text-center transition-colors duration-300
              ${isDark ? "bg-gray-900" : "bg-white"}`}
          >
            <p className="text-red-600 font-bold">{news.day}</p>
            <p
              className={`text-sm ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              {news.month}
            </p>
          </div>
        </div>

        <div className="p-6 text-right">
          <h3
            className={`text-xl font-bold leading-snug transition-colors duration-300
              ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {news.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
