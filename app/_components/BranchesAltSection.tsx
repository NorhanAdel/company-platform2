
"use client";

import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Branch {
  _id: string;
  name: string;
  about: string;
  mainImage: string;
  mainAudio?: string;
  images?: string[];
}

export default function BranchesAltSection() {
  const t = useTranslations("branche");
  const locale = useLocale();
  const { theme } = useTheme();

  const isLight = theme === "light";

  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/branches", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch branches"
          );
        }

        setBranches(
          Array.isArray(result.data) ? result.data : []
        );
      } catch (err) {
        console.error("FETCH BRANCHES ERROR:", err);
        setError("حدث خطأ أثناء تحميل الفروع");
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  return (
    <section
      className={`relative w-full py-14 sm:py-16 md:py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isLight
          ? "bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#fdfefe] text-gray-900"
          : "bg-[#050c1f] text-white"
      }`}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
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
          className={`text-center text-2xl sm:text-3xl md:text-4xl font-extrabold mb-10 sm:mb-12 md:mb-16 lg:mb-20 ${
            isLight ? "text-gray-900" : "text-white"
          }`}
        >
          {t("title")}
        </motion.h2>

        {loading && (
          <div className="flex justify-center items-center min-h-[300px]">
            <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16 text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && branches.length === 0 && (
          <div
            className={`text-center py-16 ${
              isLight ? "text-gray-500" : "text-gray-400"
            }`}
          >
            لا توجد فروع متاحة حالياً
          </div>
        )}

        {!loading && !error && branches.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 md:gap-7 lg:gap-8">

            {branches.map((branch, index) => (
              <motion.div
                key={branch._id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className={`group relative h-[400px] sm:h-[420px] md:h-[440px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
                  isLight
                    ? "bg-white hover:shadow-blue-200"
                    : "bg-gray-900 hover:shadow-blue-900/30"
                }`}
              >
                <div className="relative h-full w-full">

                  {branch.mainImage ? (
                    <img
                      src={branch.mainImage}
                      alt={branch.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-700 flex items-center justify-center text-white">
                      لا توجد صورة
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                </div>

                <div
                  className={`absolute bottom-0 left-0 p-4 sm:p-5 md:p-6 w-full backdrop-blur-sm rounded-t-2xl sm:rounded-t-3xl transition-colors duration-500 ${
                    isLight ? "bg-white/80" : "bg-black/40"
                  }`}
                >
                  <h3
                    className={`text-base sm:text-lg md:text-xl font-bold mb-3 leading-snug min-h-[48px] ${
                      isLight ? "text-gray-900" : "text-white"
                    }`}
                  >
                    {branch.name}
                  </h3>

                  {branch.mainAudio ? (
                    <audio
                      controls
                      preload="none"
                      className="w-full rounded-lg h-9 sm:h-10"
                    >
                      <source
                        src={branch.mainAudio}
                        type="audio/mpeg"
                      />
                      {t("audioNotSupported")}
                    </audio>
                  ) : (
                    <div className="text-white/70 text-sm py-2">
                      لا يوجد ملف صوتي لهذا الفرع
                    </div>
                  )}

                  <Link
                    href={`/${locale}/branches?branch=${encodeURIComponent(
                      branch._id
                    )}`}
                    className="block text-center mt-3 w-full py-2.5 sm:py-3 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-500 transition"
                  >
                    {t("more")}
                  </Link>
                </div>
              </motion.div>
            ))}

          </div>
        )}
      </div>
    </section>
  );
}
