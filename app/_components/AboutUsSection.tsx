"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

export default function AboutUsSection() {
  const t = useTranslations();
  const { theme } = useTheme();

  const tabs = [
    {
      id: "overview",
      label: t("aboutUs.tabs.overview"),
    },
    {
      id: "founder",
      label: t("aboutUs.tabs.founder"),
    },
    {
      id: "vision",
      label: t("aboutUs.tabs.vision"),
    },
  ];

  const content = {
    overview: t("aboutUs.content.overview"),
    founder: t("aboutUs.content.founder"),
    vision: t("aboutUs.content.vision"),
  };

  const fixedText = t("aboutUs.fixedText");
  const imageSrc = "/s2.jpg";

  const [activeTab, setActiveTab] =
    useState<keyof typeof content>("overview");

  const isDark = theme === "dark";

  return (
    <section
      className={`w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 transition-colors duration-500 ${
        isDark ? "bg-gray-50" : "bg-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 sm:mb-6 text-center transition-colors duration-500 ${
            isDark ? "text-gray-900" : "text-gray-50"
          }`}
        >
          {t("aboutUs.title")}
        </h2>

        <p
          className={`max-w-4xl mx-auto text-center text-sm sm:text-base md:text-lg lg:text-xl mb-8 sm:mb-10 lg:mb-12 leading-7 sm:leading-8 md:leading-9 transition-colors duration-500 ${
            isDark ? "text-gray-700" : "text-gray-300"
          }`}
        >
          {fixedText}
        </p>

        <div className="flex justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 lg:mb-12 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(tab.id as keyof typeof content)
              }
              className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-[1.02]"
                  : isDark
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-700 text-gray-200 hover:bg-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className={`flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-10 p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg transition-colors duration-500 ${
            isDark ? "bg-white" : "bg-gray-800"
          }`}
        >
          <div
            className={`w-full lg:w-1/2 flex items-center text-sm sm:text-base md:text-lg lg:text-xl leading-7 sm:leading-8 md:leading-9 transition-colors duration-500 ${
              isDark ? "text-gray-700" : "text-gray-200"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <h3
                  className={`text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 leading-tight transition-colors duration-500 ${
                    isDark ? "text-gray-900" : "text-white"
                  }`}
                >
                  {
                    tabs.find(
                      (tab) => tab.id === activeTab
                    )?.label
                  }
                </h3>

                <p className="text-justify">
                  {content[activeTab]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full lg:w-1/2 relative h-56 sm:h-64 md:h-72 lg:h-80 xl:h-96 rounded-xl overflow-hidden shadow-md">
            <Image
              src={imageSrc}
              alt={t("aboutUs.imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}