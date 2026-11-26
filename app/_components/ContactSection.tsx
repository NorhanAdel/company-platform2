"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function ContactSection() {
  const t = useTranslations("contact");
  const { theme } = useTheme();

  const isDark = theme === "dark";

  const items = [
    {
      icon: <Phone size={26} />,
      title: t("items.0.title"),
      value: t("items.0.value"),
    },
    {
      icon: <Mail size={26} />,
      title: t("items.1.title"),
      value: t("items.1.value"),
    },
    {
      icon: <MapPin size={26} />,
      title: t("items.2.title"),
      value: t("items.2.value"),
    },
  ];

  return (
    <section
      className={`relative w-full overflow-hidden py-16 sm:py-20 md:py-24 lg:py-28 transition-colors duration-500 ${
        isDark ? "bg-gray-50" : "bg-gray-900"
      }`}
    >
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark
            ? "bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_60%)]"
        }`}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`text-center text-2xl sm:text-3xl md:text-4xl font-extrabold mb-10 sm:mb-12 md:mb-16 transition-colors duration-500 ${
            isDark ? "text-gray-900" : "text-gray-50"
          }`}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -6 }}
              className={`rounded-2xl p-6 sm:p-7 md:p-8 text-center border backdrop-blur-xl transition-all duration-500 ${
                isDark
                  ? "bg-white border-gray-200 text-gray-900 shadow-lg"
                  : "bg-white/5 border-white/10 text-white"
              }`}
            >
              <div
                className={`w-14 h-14 mx-auto mb-5 sm:mb-6 flex items-center justify-center rounded-full transition-colors duration-500 ${
                  isDark
                    ? "bg-blue-50 text-blue-600"
                    : "bg-blue-500/20 text-blue-400"
                }`}
              >
                {item.icon}
              </div>

              <h3
                className={`text-lg sm:text-xl font-bold mb-3 transition-colors duration-500 ${
                  isDark ? "text-gray-900" : "text-white"
                }`}
              >
                {item.title}
              </h3>

              <p
                className={`text-sm sm:text-base leading-relaxed break-words transition-colors duration-500 ${
                  isDark ? "text-gray-600" : "text-gray-300"
                }`}
              >
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}