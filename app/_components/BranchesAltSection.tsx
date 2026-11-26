"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function BranchesAltSection() {
  const t = useTranslations("branche");
  const { theme } = useTheme();

  const isLight = theme === "dark";

  const branches = [
    { title: t("items.0"), image: "/s3.jpg", audio: "/audio1.mp3" },
    { title: t("items.1"), image: "/s4.jpg", audio: "/audio2.mp3" },
    { title: t("items.2"), image: "/s5.jpg", audio: "/audio3.mp3" },
    { title: t("items.3"), image: "/s3.jpg", audio: "/audio4.mp3" },
    { title: t("items.4"), image: "/s4.jpg", audio: "/audio5.mp3" },
    { title: t("items.5"), image: "/s5.jpg", audio: "/audio6.mp3" },
    { title: t("items.6"), image: "/s4.jpg", audio: "/audio7.mp3" },
    { title: t("items.7"), image: "/s5.jpg", audio: "/audio8.mp3" },
  ];

  return (
    <section
      className={`relative w-full py-14 sm:py-16 md:py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isLight
          ? "bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#fdfefe] text-gray-900"
          : "bg-[#050c1f] text-white"
      }`}
    >
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isLight
            ? "bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_65%)]"
            : "bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_65%)]"
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`text-center text-2xl sm:text-3xl md:text-4xl font-extrabold mb-10 sm:mb-12 md:mb-16 lg:mb-20 transition-colors duration-500 ${
            isLight ? "text-gray-900" : "text-white"
          }`}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 md:gap-7 lg:gap-8">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className={`group relative h-[400px] sm:h-[420px] md:h-[440px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
                isLight
                  ? "bg-white hover:shadow-blue-200"
                  : "bg-gray-900 hover:shadow-blue-900/30"
              }`}
            >
              <div className="relative h-full w-full">
                <Image
                  src={branch.image}
                  alt={branch.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              <div
                className={`absolute bottom-0 left-0 p-4 sm:p-5 md:p-6 w-full backdrop-blur-sm rounded-t-2xl sm:rounded-t-3xl transition-colors duration-500 ${
                  isLight ? "bg-white/80" : "bg-black/40"
                }`}
              >
                <h3
                  className={`text-base sm:text-lg md:text-xl font-bold mb-2 leading-snug min-h-[48px] transition-colors duration-500 ${
                    isLight ? "text-gray-900" : "text-white"
                  }`}
                >
                  {branch.title}
                </h3>

                <audio controls className="w-full rounded-lg h-9 sm:h-10">
                  <source src={branch.audio} type="audio/mpeg" />
                  {t("audioNotSupported")}
                </audio>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-3 w-full py-2.5 sm:py-3 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-500 transition"
                >
                  {t("more")}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}