"use client";

import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const steps = [
  {
    number: "01",
    title: "التواصل السريع",
    desc: "اتصل بنا أو املأ النموذج عبر الإنترنت لتوضيح احتياجاتك",
  },
  {
    number: "02",
    title: "التحليل والتقييم",
    desc: "نقوم بتحليل مشكلتك أو طلبك ونقدم لك الحل الأنسب",
  },
  {
    number: "03",
    title: "التنفيذ والمتابعة",
    desc: "ننفذ الحل بسرعة ونتابع لضمان رضاك التام",
  },
];

export default function StepsSection() {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  return (
    <section className="w-full text-center mx-auto py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <h2
          className={`text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 text-center ${
            isDark ? "text-white" : "text-[#0b1a33]"
          }`}
        >
          حلولك بانتظارك في 3 خطوات سهلة
        </h2>

        <p
          className={`leading-relaxed transition-colors text-center duration-300 ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          نحن هنا لجعل الأمور أكثر بساطة لك. باتباع هذه الخطوات الثلاث السهلة،
          سنضمن معالجة مشكلتك أو احتياجاتك بسرعة وفعالية، دون أي تعقيدات.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            whileHover={{ y: -8 }}
            className={`rounded-2xl p-10 text-center transition-all duration-300 ${
              isDark
                ? "bg-gray-800 border border-gray-700 shadow-black/40 hover:bg-gray-700"
                : "bg-white border border-gray-100 shadow-sm hover:shadow-lg"
            }`}
          >
            <div className="relative flex justify-center mb-6">
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center ${
                  isDark ? "bg-gray-700" : "bg-pink-100"
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-[#caa46a] flex items-center justify-center text-white text-xl font-bold">
                  {step.number}
                </div>
              </div>
            </div>

            <h3
              className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                isDark ? "text-white" : "text-[#0b1a33]"
              }`}
            >
              {step.title}
            </h3>

            <p
              className={`leading-relaxed text-sm transition-colors duration-300 ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
