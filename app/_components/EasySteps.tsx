"use client";

import { motion } from "framer-motion";
import { PhoneCall, SearchCheck, Rocket } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function EasySteps() {
  const t = useTranslations("easySteps");
  const { theme } = useTheme();

  const isDark = theme === "dark";

  const steps = [
    {
      number: "01",
      title: t("steps.0.title"),
      desc: t("steps.0.desc"),
      icon: PhoneCall,
    },
    {
      number: "02",
      title: t("steps.1.title"),
      desc: t("steps.1.desc"),
      icon: SearchCheck,
    },
    {
      number: "03",
      title: t("steps.2.title"),
      desc: t("steps.2.desc"),
      icon: Rocket,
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
            ? "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.12),transparent_60%)]"
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 transition-colors duration-500 ${
            isDark ? "text-gray-900" : "text-gray-100"
          }`}
        >
          {t("title")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className={`max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 transition-colors duration-500 ${
            isDark ? "text-gray-600" : "text-gray-300"
          }`}
        >
          {t("subtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.2,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                className={`relative overflow-hidden rounded-3xl p-7 sm:p-8 md:p-10 border shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-colors duration-500 ${
                  isDark
                    ? "bg-white border-gray-100"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                <span
                  className={`absolute -top-4 sm:-top-5 md:-top-6 right-5 sm:right-6 md:right-8 text-5xl sm:text-6xl font-extrabold transition-colors duration-500 ${
                    isDark ? "text-blue-100" : "text-blue-400/10"
                  }`}
                >
                  {step.number}
                </span>

                <motion.div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 sm:mb-6 flex items-center justify-center rounded-2xl transition-colors duration-500 ${
                    isDark
                      ? "bg-blue-50 text-blue-700"
                      : "bg-blue-900 text-blue-400"
                  }`}
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                >
                  <Icon size={28} />
                </motion.div>

                <h3
                  className={`relative text-lg sm:text-xl font-bold mb-3 transition-colors duration-500 ${
                    isDark ? "text-gray-900" : "text-gray-100"
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`relative text-sm sm:text-base leading-6 sm:leading-7 transition-colors duration-500 ${
                    isDark ? "text-gray-600" : "text-gray-300"
                  }`}
                >
                  {step.desc}
                </p>

                <motion.div
                  className="absolute inset-0 rounded-3xl bg-blue-600/5 opacity-0 pointer-events-none"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}