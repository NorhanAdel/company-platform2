"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

type NewsItem = {
  title: string;
  date: string;
  image: string;
};

type LatestNewsProps = {
  news: NewsItem[];
  onSelectNews: (news: NewsItem) => void;
};

export default function LatestNews({ news, onSelectNews }: LatestNewsProps) {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  return (
    <div
      className={`rounded-3xl p-6 shadow-sm space-y-6 transition-colors duration-300 ${
        isDark ? "bg-gray-800" : "bg-gray-100"
      }`}
    >
      <h3
        className={`text-lg font-bold transition-colors duration-300 ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        آخر المقالات
      </h3>

      {news.map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.03 }}
          className="flex gap-4 items-center cursor-pointer"
          onClick={() => onSelectNews(item)} // هنا بنرسل الخبر للـ NewsHero
        >
          <div className="relative w-20 h-16 rounded-xl overflow-hidden">
            <Image src={item.image} alt={item.title} fill className="object-cover" />
          </div>

          <div className="text-sm space-y-1">
            <span
              className={`text-xs transition-colors duration-300 ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {item.date}
            </span>
            <p
              className={`font-semibold leading-snug transition-colors duration-300 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {item.title}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}