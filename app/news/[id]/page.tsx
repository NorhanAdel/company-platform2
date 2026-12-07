
"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Image as ImageIcon,
  ArrowUpLeft,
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

  const bg = isDark ? "bg-[#080e1b]" : "bg-[#f7f7f5]";
  const card = isDark ? "bg-[#111c30]" : "bg-white";
  const heading = isDark ? "text-white" : "text-[#172033]";
  const paragraph = isDark ? "text-gray-300" : "text-gray-600";
  const muted = isDark ? "text-gray-400" : "text-gray-500";

  const goBack = () => router.push(`/${locale}/news`);

  if (loading) {
    return (
      <div className={`${bg} min-h-screen flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-5">
          <div className="w-12 h-12 border-[3px] border-[#F68048] border-t-transparent rounded-full animate-spin" />
          <p className={muted}>جاري تحميل الخبر...</p>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <main className={`${bg} min-h-screen`}>
        <Hero title="الأخبار" currentPage="تفاصيل الخبر" />

        <div className="min-h-[450px] flex flex-col items-center justify-center gap-6 px-5">
          <Newspaper size={55} className="text-[#F68048]" />

          <p className="text-red-500 text-xl font-bold text-center">
            {error || "الخبر غير موجود"}
          </p>

          <button
            onClick={goBack}
            className="bg-[#F68048] text-white px-8 py-3 rounded-full hover:bg-[#e66d36] transition"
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
    <main className={`${bg} min-h-screen transition-colors duration-500`}>
      <Hero title="الأخبار" currentPage={news.title} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        <motion.button
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={goBack}
          className={`flex items-center gap-3 mb-10 font-semibold transition-colors ${
            isDark
              ? "text-gray-300 hover:text-[#F68048]"
              : "text-gray-600 hover:text-[#F68048]"
          }`}
        >
          <ArrowRight size={19} />
          العودة إلى جميع الأخبار
        </motion.button>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >

          <div className="mb-10 text-center max-w-4xl mx-auto">

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 bg-[#F68048]/10 text-[#F68048] px-5 py-2 rounded-full text-sm font-bold mb-7"
            >
              <Newspaper size={17} />
              أخبار الظاهري
            </motion.div>

            <h1
              className={`${heading} text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.7] mb-7`}
            >
              {news.title}
            </h1>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              {formattedDate && (
                <div className={`flex items-center gap-2 ${muted} text-sm`}>
                  <CalendarDays size={18} className="text-[#F68048]" />
                  <span>{formattedDate}</span>
                </div>
              )}

              <span className="w-1.5 h-1.5 rounded-full bg-[#F68048]" />

              <span className="text-[#F68048] text-sm font-semibold">
                مجموعة الظاهري
              </span>
            </div>

            <div className="w-24 h-1 bg-[#F68048] rounded-full mx-auto mt-8" />
          </div>

          {news.images?.[0] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-[280px] sm:h-[430px] lg:h-[580px] rounded-2xl sm:rounded-[30px] overflow-hidden mb-12 shadow-2xl"
            >
              <img
                src={news.images[0]}
                alt={news.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#F68048]" />
            </motion.div>
          )}

          <div className={`${card} rounded-2xl sm:rounded-[28px] shadow-lg border ${
            isDark ? "border-white/5" : "border-gray-100"
          } p-6 sm:p-10 lg:p-14`}>

            <div className="flex items-center gap-4 mb-9">
              <div className="w-12 h-12 rounded-xl bg-[#F68048]/10 flex items-center justify-center">
                <Newspaper size={23} className="text-[#F68048]" />
              </div>

              <div>
                <h2 className={`${heading} text-xl font-bold`}>
                  تفاصيل الخبر
                </h2>

                <p className={`${muted} text-sm mt-1`}>
                  آخر أخبار ومستجدات مجموعة الظاهري
                </p>
              </div>
            </div>

            <div className={`w-full h-px mb-10 ${
              isDark ? "bg-white/10" : "bg-gray-100"
            }`} />

            <p
              className={`${paragraph} text-base sm:text-lg lg:text-xl leading-[2.3] text-right whitespace-pre-line`}
            >
              {news.description}
            </p>

          </div>

          {news.images?.length > 1 && (
            <section className="mt-16">

              <div className="flex items-center justify-between flex-wrap gap-4 mb-9">

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F68048]/10 flex items-center justify-center">
                    <ImageIcon size={24} className="text-[#F68048]" />
                  </div>

                  <div>
                    <h2 className={`${heading} text-2xl font-extrabold`}>
                      معرض الصور
                    </h2>

                    <p className={`${muted} text-sm mt-1`}>
                      صور وتفاصيل إضافية عن الخبر
                    </p>
                  </div>
                </div>

                <span className="text-[#F68048] text-sm font-bold">
                  {news.images.length - 1} صور
                </span>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {news.images.slice(1).map((image, index) => (
                  <motion.div
                    key={`${image}-${index}`}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg ${
                      isDark ? "bg-[#111c30]" : "bg-white"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${news.title} ${index + 2}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="absolute bottom-5 right-5 flex items-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-sm font-semibold">
                        صورة {index + 2}
                      </span>
                      <ArrowUpLeft size={19} />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#F68048] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
                  </motion.div>
                ))}

              </div>
            </section>
          )}

          <div className="mt-16 flex justify-center">
            <button
              onClick={goBack}
              className="group flex items-center gap-3 bg-[#F68048] hover:bg-[#e66d36] text-white font-bold px-9 py-4 rounded-full shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1"
            >
              <ArrowRight size={20} />
              العودة إلى الأخبار
            </button>
          </div>

        </motion.article>
      </div>
    </main>
  );
}
