"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function WhyChooseUs() {
  const t = useTranslations("whyChooseUs");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const items = [
    { title: t("items.0.title"), content: t("items.0.content") },
    { title: t("items.1.title"), content: t("items.1.content") },
    { title: t("items.2.title"), content: t("items.2.content") },
  ];

  return (
    <section
      className={`relative w-full py-28 overflow-hidden transition-colors duration-500 ${
        !isDark
          ? "bg-gray-900"
          : "bg-gradient-to-b from-[#f7f6f2] via-[#fdfdfc] to-[#f7f6f2]"
      }`}
    >
      {/* Background Glow */}
      <div
        className={`absolute inset-0 ${
          !isDark
            ? "bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_top,rgba(107,124,89,0.12),transparent_60%)]"
        }`}
      />

      <div
        className={`relative max-w-6xl mx-auto px-6 transition-colors duration-500 ${
          !isDark ? "text-gray-200" : "text-gray-800"
        }`}
      >
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-center text-3xl md:text-4xl font-extrabold mb-20 relative transition-colors duration-500 ${
            !isDark ? "text-white" : ""
          }`}
        >
          {t("title")}

          <motion.span
            className={`absolute left-1/2 -bottom-3 h-1 rounded-full ${
              !isDark ? "bg-indigo-500" : "bg-[#2845D6]"
            }`}
            style={{ transform: "translateX(-50%)" }}
            animate={{ width: ["0%", "140px"] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        </motion.h2>

        {/* Accordion */}
        <div className="space-y-8">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`rounded-3xl overflow-hidden border transition-all duration-500 ${
                  !isDark
                    ? "bg-gray-800 border-gray-700 shadow-black/30"
                    : "bg-white border-gray-200 shadow-[0_25px_60px_rgba(0,0,0,0.08)]"
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`w-full flex items-center justify-between px-8 py-6 text-lg md:text-xl font-semibold transition-colors duration-300 ${
                    !isDark
                      ? "hover:bg-gray-700 text-white"
                      : "hover:bg-[#f4f5f1]"
                  }`}
                >
                  <span>{item.title}</span>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.35 }}
                    className={
                      !isDark ? "text-indigo-400" : "text-[#6b7c59]"
                    }
                  >
                    <ChevronDown size={22} />
                  </motion.span>
                </button>

                {/* Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className={`px-8 pb-8 text-sm md:text-base leading-relaxed transition-colors duration-500 ${
                        !isDark
                          ? "text-gray-300 bg-gray-800/60"
                          : "text-gray-600 bg-[#fafafa]"
                      }`}
                    >
                      {item.content}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}