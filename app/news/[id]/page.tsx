
"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Image as ImageIcon,
  Newspaper,
} from "lucide-react";

import Hero from "@/app/_components/Hero";
import { useTheme } from "@/app/context/ThemeContext";

interface NewsItem {
  _id: string;
  title: string;
  description: string;
  createdAt?: string;
  date?: string;
  images: string[];
}

function getLocalizedText(value: any, locale: string) {
  if (typeof value === "string") return value;
  if (!value) return "";
  return value[locale] || value.ar || value.en || "";
}

export default function NewsDetails() {
  const { theme } = useTheme();
  const locale = useLocale();
  const params = useParams();
  const router = useRouter();

  const id = String(params.id);
  const isDark = theme === "dark";

  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/news/${id}?locale=${encodeURIComponent(locale)}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load news");
        }

        const item = result.data;

        if (!active) return;

        setNews({
          ...item,
          title: getLocalizedText(item.title, locale),
          description: getLocalizedText(item.description, locale),
          images: Array.isArray(item.images) ? item.images : [],
        });
      } catch (err) {
        console.error("NEWS DETAILS ERROR:", err);

        if (active) {
          setError("حدث خطأ أثناء تحميل الخبر");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    if (id) fetchNews();

    return () => {
      active = false;
    };
  }, [id, locale]);

  const goBack = () => router.push(`/${locale}/news`);

  const bgMain = isDark ? "bg-gray-900" : "bg-gray-50";
  const bgSecondary = isDark ? "bg-gray-800" : "bg-white";
  const textMain = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-300" : "text-gray-600";
  const muted = isDark ? "text-gray-400" : "text-gray-500";

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bgMain}`}>
        <div className="w-12 h-12 border-4 border-[#F68048] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !news) {
    return (
      <main className={`${bgMain} min-h-screen`}>
        <Hero title="الأخبار" currentPage="تفاصيل الخبر" />

        <div className="min-h-[400px] flex flex-col items-center justify-center gap-6">
          <p className="text-red-500 text-xl font-bold">
            {error || "الخبر غير موجود"}
          </p>

          <button
            onClick={goBack}
            className="bg-[#F68048] text-white px-7 py-3 rounded-full hover:bg-[#e66d36] transition"
          >
            الرجوع للأخبار
          </button>
        </div>
      </main>
    );
  }

  const date = news.createdAt || news.date;

  const formattedDate = date
    ? new Date(date).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <main className={`${bgMain} min-h-screen transition-colors duration-500`}>
      <Hero title="الأخبار" currentPage={news.title} />

      <div
        className={`w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-12 sm:py-16 space-y-14 ${textMain}`}
      >
        <button
          onClick={goBack}
          className={`flex items-center gap-2 font-semibold transition-colors ${
            isDark
              ? "text-gray-300 hover:text-[#F68048]"
              : "text-gray-700 hover:text-[#F68048]"
          }`}
        >
          <ArrowRight size={20} />
          الرجوع للأخبار
        </button>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${bgSecondary} rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

            {/* Image - 50% */}
            <div className="w-full min-w-0">
              {news.images?.[0] ? (
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-[350px] sm:h-[450px] lg:h-full lg:min-h-[550px] rounded-2xl overflow-hidden"
                >
                  <img
                    src={news.images[0]}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#F68048]" />
                </motion.div>
              ) : (
                <div className="w-full h-[350px] lg:h-full lg:min-h-[550px] rounded-2xl bg-gray-200 flex items-center justify-center">
                  <Newspaper size={55} className="text-[#F68048]" />
                </div>
              )}
            </div>

            {/* Content - 50% */}
            <div className="w-full min-w-0 flex flex-col justify-center py-5 sm:py-8 lg:py-10 px-2 sm:px-4 lg:px-6 space-y-7">

              <div className="flex items-center gap-3">
                <span className="w-10 h-1 bg-[#F68048] rounded-full" />

                <span className="text-[#F68048] font-bold text-sm">
                  أخبار مجموعة الظاهري
                </span>
              </div>

              <h1
                className={`${textMain} text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-extrabold leading-relaxed`}
              >
                {news.title}
              </h1>

              {formattedDate && (
                <div className={`flex items-center gap-3 ${muted}`}>
                  <CalendarDays size={20} className="text-[#F68048] shrink-0" />

                  <span className="text-sm sm:text-base">
                    {formattedDate}
                  </span>
                </div>
              )}

              <div className="w-full h-px bg-gray-400/20" />

              <p
                className={`${textSecondary} text-base sm:text-lg leading-[2.2] text-right whitespace-pre-line`}
              >
                {news.description}
              </p>

              <div className="flex items-center gap-3 pt-3">
                <div className="w-11 h-11 rounded-xl bg-[#F68048]/10 flex items-center justify-center shrink-0">
                  <Newspaper size={21} className="text-[#F68048]" />
                </div>

                <span className={`${textSecondary} text-sm font-semibold`}>
                  مجموعة الظاهري
                </span>
              </div>

            </div>
          </div>
        </motion.section>

        {/* News Gallery */}
        {news.images?.length > 1 && (
          <section className="space-y-8">

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F68048]/10 flex items-center justify-center">
                  <ImageIcon size={25} className="text-[#F68048]" />
                </div>

                <div>
                  <h2 className={`${textMain} text-2xl font-extrabold`}>
                    معرض الصور
                  </h2>

                  <p className={`${muted} text-sm mt-1`}>
                    صور إضافية من الخبر
                  </p>
                </div>
              </div>

              <span className="text-[#F68048] font-bold text-sm">
                {news.images.length - 1} صور
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.images.slice(1).map((image, index) => (
                <motion.div
                  key={`${image}-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg group"
                >
                  <img
                    src={image}
                    alt={`${news.title} ${index + 2}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute bottom-4 right-5 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    صورة {index + 2}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        <div className="flex justify-center pt-4">
          <button
            onClick={goBack}
            className="flex items-center gap-3 bg-[#F68048] hover:bg-[#e66d36] text-white font-bold px-9 py-4 rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <ArrowRight size={20} />
            العودة إلى الأخبار
          </button>
        </div>
      </div>
    </main>
  );
}
