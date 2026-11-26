"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, ArrowLeft } from "lucide-react";

type BranchSideCardProps = {
  theme?: string;
};

export default function BranchSideCard({
  theme,
}: BranchSideCardProps) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`sticky top-32 rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col items-center text-center min-h-[560px] md:min-h-[620px] justify-between overflow-hidden border transition-all duration-500 ${
        isDark
          ? "bg-white border-gray-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-gray-900"
          : "bg-gradient-to-b from-[#0b1a33] to-[#050c1f] border-slate-700 shadow-[0_20px_60px_rgba(0,0,0,0.35)] text-white"
      }`}
    >
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          isDark
            ? "bg-[#F68048]"
            : "bg-gradient-to-r from-[#F68048] to-blue-500"
        }`}
      />

      <div className="relative z-10 w-full flex flex-col items-center">
        <div
          className={`rounded-2xl p-4 sm:p-5 mb-6 transition-all duration-500 ${
            isDark
              ? "bg-gray-50 border border-gray-200 shadow-sm"
              : "bg-white border border-white/10 shadow-xl"
          }`}
        >
          <Image
            src="/l.png"
            alt="logo"
            width={220}
            height={170}
            className="w-[180px] sm:w-[200px] md:w-[220px] h-auto object-contain"
          />
        </div>

        <div>
          <h4
            className={`text-xl sm:text-2xl font-bold mb-3 ${
              isDark ? "text-gray-900" : "text-white"
            }`}
          >
            هل تحتاج إلى مساعدة؟
          </h4>

          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isDark ? "text-gray-600" : "text-gray-300"
            }`}
          >
            أي استفسار أو طلب، تواصل معنا مباشرة
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className={`relative z-10 w-full my-8 rounded-2xl p-5 sm:p-6 space-y-4 border transition-all duration-500 ${
          isDark
            ? "bg-gray-50 border-gray-200"
            : "bg-white/5 border-white/10"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <h5
            className={`font-bold text-lg ${
              isDark ? "text-gray-900" : "text-white"
            }`}
          >
            كتيباتنا
          </h5>

          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              isDark
                ? "bg-orange-50 text-[#F68048]"
                : "bg-white/10 text-[#F68048]"
            }`}
          >
            <Download className="w-4 h-4" />
          </div>
        </div>

        <a
          href="/Business_download.pdf"
          download
          className={`group flex items-center justify-between gap-4 rounded-xl px-4 sm:px-5 py-4 transition-all duration-300 border ${
            isDark
              ? "bg-white border-gray-200 hover:border-[#F68048] hover:bg-orange-50"
              : "bg-white/10 border-white/10 hover:bg-white/15 hover:border-white/20"
          }`}
        >
          <div className="text-right">
            <p
              className={`font-semibold text-sm sm:text-base ${
                isDark ? "text-gray-900" : "text-white"
              }`}
            >
              Business_download
            </p>

            <span
              className={`text-xs sm:text-sm ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              تحميل الكتيب
            </span>
          </div>

          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
              isDark
                ? "bg-orange-50 text-[#F68048] group-hover:bg-[#F68048] group-hover:text-white"
                : "bg-white/10 text-blue-400 group-hover:bg-[#F68048] group-hover:text-white"
            }`}
          >
            <Download className="w-5 h-5" />
          </div>
        </a>
      </motion.div>

      <motion.a
        href="/contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={`relative z-10 flex items-center justify-center gap-3 w-full sm:w-auto min-w-[180px] px-7 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 ${
          isDark
            ? "bg-[#F68048] text-white hover:bg-[#e66e35] shadow-lg shadow-orange-200"
            : "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-950/30"
        }`}
      >
        <span>تواصل معنا</span>
        <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
      </motion.a>
    </motion.div>
  );
}