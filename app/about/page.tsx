"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Briefcase,
  Users,
  Globe,
  Calendar,
  UserCheck,
  Layers,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import Hero from "../_components/Hero";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";

interface CounterProps {
  end: number;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
}

/* ================= Counter ================= */
function Counter({ end, icon: Icon, title }: CounterProps) {
  const { isDark } = useTheme();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div
      className={`flex flex-col items-center text-center p-6 rounded-xl transition-all duration-500 shadow ${
        !isDark
          ? "bg-gray-800 hover:shadow-black/40"
          : "bg-white hover:shadow-xl"
      }`}
    >
      <div
        className={`w-14 h-14 flex items-center justify-center rounded-full mb-4 ${
          !isDark ? "bg-blue-900" : "bg-blue-100"
        }`}
      >
        <Icon
          className={`w-7 h-7 ${
            !isDark ? "text-blue-400" : "text-blue-600"
          }`}
        />
      </div>

      <h3
        className={`text-3xl font-extrabold ${
          !isDark ? "text-white" : "text-gray-900"
        }`}
      >
        {count.toLocaleString()}+
      </h3>

      <p
        className={`mt-2 font-medium ${
          !isDark ? "text-gray-300" : "text-gray-600"
        }`}
      >
        {title}
      </p>
    </div>
  );
}

/* ================= Page ================= */

export default function About() {
  const { isDark } = useTheme();
  const t = useTranslations("About");

  const [active, setActive] = useState<number | null>(1);

  const data = [
    {
      id: 1,
      title: t("accordion.founder.title"),
      content: t("accordion.founder.content"),
    },
    {
      id: 2,
      title: t("accordion.overview.title"),
      content: t("accordion.overview.content"),
    },
    {
      id: 3,
      title: t("accordion.vision.title"),
      content: t("accordion.vision.content"),
    },
  ];

  return (
    <>
      <Hero title={t("hero.title")} currentPage={t("hero.title")} />

      {/* ===== Company Section ===== */}
      <section
        className={`w-full py-24 transition-colors duration-500 ${
          !isDark ? "bg-gray-900" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`text-right ${
              !isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <h2
              className={`text-4xl md:text-5xl mb-8 font-extrabold ${
                !isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {t("company.title")}
            </h2>

            <p className="mb-4 leading-relaxed">
              {t("company.paragraph1")}
            </p>
            <p className="leading-relaxed">
              {t("company.paragraph2")}
            </p>
          </div>

          <div className="relative w-full h-80 md:h-[400px]">
            <Image
              src="/ceo-about.png"
              alt="about"
              fill
              className="object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ===== Numbers ===== */}
      <section
        className={`w-full py-24 transition-colors duration-500 ${
          !isDark ? "bg-gray-800" : "bg-gray-50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <p
            className={`text-xl md:text-4xl font-extrabold mb-5 ${
              !isDark ? "text-white" : "text-gray-900"
            }`}
          >
            {t("numbers.title")}
          </p>

          <h3
            className={`inline-block px-6 py-2 rounded-full font-semibold ${
              !isDark
                ? "bg-blue-900 text-blue-300"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {t("numbers.subtitle")}
          </h3>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <Counter end={15000} icon={Briefcase} title={t("numbers.items.solutions")} />
          <Counter end={196} icon={Users} title={t("numbers.items.experts")} />
          <Counter end={999} icon={Globe} title={t("numbers.items.partners")} />
          <Counter end={41} icon={Calendar} title={t("numbers.items.years")} />
          <Counter end={5000} icon={UserCheck} title={t("numbers.items.employees")} />
          <Counter end={80} icon={Layers} title={t("numbers.items.activities")} />
        </div>
      </section>

      {/* ===== Accordion ===== */}
      <section
        className={`w-full py-24 transition-colors duration-500 ${
          !isDark ? "bg-gray-900 text-white" : "bg-[#0B1220] text-white"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14 text-right">
            <span className="text-blue-400 text-sm block mb-2">
              {t("why.smallTitle")}
            </span>

            <h2 className="text-4xl font-extrabold mb-3">
              {t("why.title")}{" "}
              <span className="text-blue-500">
                {t("why.highlight")}
              </span>
            </h2>
          </div>

          <div className="space-y-6">
            {data.map((item, index) => {
              const isOpen = active === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition duration-500 ${
                    isOpen
                      ? "bg-white text-gray-800"
                      : "border-white/20 bg-transparent"
                  }`}
                >
                  <button
                    onClick={() => setActive(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between px-6 py-5 text-right"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-blue-500 font-bold text-lg">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      <span className="font-bold text-lg">
                        {item.title}
                      </span>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="text-blue-500" />
                    ) : (
                      <ChevronDown className="text-blue-500" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 leading-relaxed text-gray-600">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}