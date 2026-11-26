"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  Calculator,
  Settings,
  Trophy,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext"; // نفس المسار عندك

export default function WorkSteps() {
  const t = useTranslations("workSteps");
  const { theme } = useTheme();

  const isDark = theme === "dark";

  const steps = [
    {
      title: t("steps.0.title"),
      desc: t("steps.0.desc"),
      icon: ClipboardList,
      number: "01",
    },
    {
      title: t("steps.1.title"),
      desc: t("steps.1.desc"),
      icon: Calculator,
      number: "02",
    },
    {
      title: t("steps.2.title"),
      desc: t("steps.2.desc"),
      icon: Settings,
      number: "03",
    },
    {
      title: t("steps.3.title"),
      desc: t("steps.3.desc"),
      icon: Trophy,
      number: "04",
    },
  ];

  return (
    <section
      className={`relative w-full py-28 transition-colors duration-500 overflow-hidden ${
        !isDark ? "bg-gray-900" : "bg-[#f8fafc]"
      }`}
    >
      {/* Background Glow */}
      <div
        className={`absolute inset-0 ${
          !isDark
            ? "bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_top,rgba(30,64,175,0.08),transparent_60%)]"
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className={`text-4xl md:text-5xl font-extrabold mb-14 relative inline-block transition-colors duration-500 ${
            !isDark ? "text-white" : "text-gray-900"
          }`}
        >
          {t("title")}

          <motion.span
            className={`absolute right-0 -bottom-3 h-1 w-0 rounded-full ${
              !isDark ? "bg-indigo-500" : "bg-[#2845D6]"
            }`}
            animate={{ width: ["0%", "100%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 1.5,
            }}
          />
        </motion.h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -12 }}
                className={`relative rounded-3xl p-8 border transition-all duration-500 shadow-lg ${
                  !isDark
                    ? "bg-gray-800 border-gray-700 shadow-black/30"
                    : "bg-white border-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
                }`}
              >
                {/* Number */}
                <span
                  className={`absolute top-6 left-6 text-6xl font-extrabold transition-colors duration-500 ${
                    !isDark ? "text-gray-700" : "text-blue-100"
                  }`}
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className={`w-14 h-14 mb-6 flex items-center justify-center rounded-2xl relative z-10 transition-colors duration-500 ${
                    !isDark
                      ? "bg-indigo-600/20 text-indigo-400"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  <Icon size={28} />
                </div>

                {/* Content */}
                <h3
                  className={`text-xl font-bold mb-3 relative z-10 transition-colors duration-500 ${
                    !isDark ? "text-white" : "text-[#0f172a]"
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed relative z-10 transition-colors duration-500 ${
                    !isDark ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {step.desc}
                </p>

                {/* Hover Overlay */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl opacity-0 transition duration-300 ${
                    !isDark
                      ? "bg-indigo-500/10 hover:opacity-100"
                      : "bg-blue-600/5 hover:opacity-100"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}