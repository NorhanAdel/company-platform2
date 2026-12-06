
"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Image as ImageIcon,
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
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/news/${id}?locale=${locale}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load news");
        }

        const item = result.data;

        setNews({
          ...item,
          title: getLocalizedText(item.title, locale),
          description: getLocalizedText(
            item.description,
            locale
          ),
          images: Array.isArray(item.images)
            ? item.images
            : [],
        });
      } catch (err) {
        console.error("NEWS DETAILS ERROR:", err);
        setError("حدث خطأ أثناء تحميل الخبر");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchNews();
  }, [id, locale]);

  const bg = isDark ? "bg-[#080e1b]" : "bg-gray-50";
  const card = isDark ? "bg-[#111c30]" : "bg-white";
  const heading = isDark ? "text-white" : "text-gray-900";
  const paragraph = isDark ? "text-gray-300" : "text-gray-600";

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <div className="w-12 h-12 border-4 border-[#F68048] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className={`${bg} min-h-screen`}>
        <Hero title="الأخبار" currentPage="تفاصيل الخبر" />

        <div className="min-h-[400px] flex flex-col items-center justify-center gap-6">
          <p className="text-red-500 text-xl font-bold">
            {error || "الخبر غير موجود"}
          </p>

          <button
            onClick={() => router.push(`/${locale}/news`)}
            className="bg-[#F68048] text-white px-7 py-3 rounded-full"
          >
            الرجوع للأخبار
          </button>
        </div>
      </div>
    );
  }

  const date = news.createdAt || news.date;

  return (
    <main className={`${bg} min-h-screen transition-colors duration-500`}>
      <Hero title="الأخبار" currentPage={news.title} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">

        <button
          onClick={() => router.push(`/${locale}/news`)}
          className={`flex items-center gap-2 mb-8 font-semibold transition-colors ${
            isDark
              ? "text-white hover:text-[#F68048]"
              : "text-gray-700 hover:text-[#F68048]"
          }`}
        >
          <ArrowRight size={20} />
          الرجوع للأخبار
        </button>

        <motion.article
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`${card} rounded-3xl overflow-hidden shadow-xl`}
        >
          {news.images?.[0] && (
            <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[550px]">
              <img
                src={news.images[0]}
                alt={news.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>
          )}

          <div className="p-6 sm:p-10 lg:p-14">

            <div className="flex items-center gap-3 text-[#F68048] mb-6">
              <CalendarDays size={20} />

              <span className="text-sm font-medium">
                {date
                  ? new Date(date).toLocaleDateString(locale)
                  : ""}
              </span>
            </div>

            <h1 className={`${heading} text-2xl sm:text-3xl lg:text-5xl font-extrabold leading-relaxed mb-8 text-right`}>
              {news.title}
            </h1>

            <div className="w-20 h-1 bg-[#F68048] rounded-full mr-0 ml-auto mb-10" />

            <p className={`${paragraph} text-base sm:text-lg lg:text-xl leading-[2.2] text-right whitespace-pre-line`}>
              {news.description}
            </p>

            {news.images?.length > 1 && (
              <section className="mt-16">
                <div className="flex items-center gap-3 mb-8">
                  <ImageIcon className="text-[#F68048]" size={25} />

                  <h2 className={`${heading} text-2xl font-bold`}>
                    صور الخبر
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {news.images.slice(1).map((image, index) => (
                    <motion.div
                      key={`${image}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="h-64 rounded-2xl overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={`${news.title} ${index + 2}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </motion.article>
      </div>
    </main>
  );
}
