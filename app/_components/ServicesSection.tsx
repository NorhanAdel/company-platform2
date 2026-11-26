"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Rocket,
  Star,
  Users,
  Award,
  Headphones,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function PerformanceSection() {
  const t = useTranslations("performance");
  const { theme } = useTheme();

  const features = [
    { icon: Rocket, text: t("features.0") },
    { icon: Star, text: t("features.1") },
    { icon: Users, text: t("features.2") },
    { icon: Award, text: t("features.3") },
    { icon: Headphones, text: t("features.4") },
  ];

  return (
    <section
      className={`relative w-full py-14 sm:py-18 md:py-22 lg:py-28 transition-colors duration-500 ${
        theme !== "dark"
          ? "bg-gray-900 text-gray-200"
          : "bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#fdfefe] text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full text-right space-y-6 sm:space-y-8 lg:space-y-10 lg:mr-2"
          >
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight transition-colors duration-500 ${
                theme !== "dark"
                  ? "text-white"
                  : "text-gray-900"
              }`}
            >
              {t("title")}{" "}
              <span className="text-indigo-600">
                {t("highlight")}
              </span>
            </h2>

            <p
              className={`text-sm sm:text-base md:text-lg leading-7 sm:leading-8 max-w-xl ml-auto transition-colors duration-500 ${
                theme !== "dark"
                  ? "text-gray-300"
                  : "text-gray-600"
              }`}
            >
              {t("description")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {features.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl shadow-md transition-colors duration-500 ${
                      theme !== "dark"
                        ? "bg-gray-800"
                        : "bg-white"
                    }`}
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className={`shrink-0 p-2.5 sm:p-3 rounded-lg transition-colors duration-500 ${
                        theme !== "dark"
                          ? "bg-gray-700"
                          : "bg-indigo-100"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-500 ${
                          theme !== "dark"
                            ? "text-indigo-400"
                            : "text-indigo-600"
                        }`}
                      />
                    </motion.div>

                    <span
                      className={`text-sm sm:text-base font-medium leading-6 transition-colors duration-500 ${
                        theme !== "dark"
                          ? "text-gray-200"
                          : "text-gray-800"
                      }`}
                    >
                      {item.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              href={`tel:${t("phoneRaw")}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg cursor-pointer transition-colors duration-500 text-sm sm:text-base ${
                theme === "dark"
                  ? "bg-indigo-500 text-white hover:bg-indigo-600"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              <Phone className="w-5 h-5" />
              {t("phoneDisplay")}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex justify-center items-center w-full"
          >
            <motion.div
              className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] aspect-square z-10"
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/s2.jpg"
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, (max-width: 1024px) 380px, 420px"
                className="object-cover rounded-xl shadow-xl"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}