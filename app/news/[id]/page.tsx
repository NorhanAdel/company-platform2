"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import Hero from "@/app/_components/Hero";
import { useTheme } from "../../context/ThemeContext";

interface NewsItem {
  _id: string;
  title: string;
  description: string;
  date: string;
  images: string[];
}

export default function NewsDetails() {
  const { theme } = useTheme();
  const locale = useLocale();
  const params = useParams();

  const isDark = theme !== "dark";

  const id = String(params.id);

  const [news, setNews] = useState<NewsItem[]>([]);
  const [selectedArticle, setSelectedArticle] =
    useState<NewsItem | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/news?locale=${locale}`,
          {
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message ||
              "Failed to fetch news"
          );
        }

        const data = result.data || [];

        setNews(data);

        const article = data.find(
          (item: NewsItem) =>
            item._id === id
        );

        if (article) {
          setSelectedArticle(article);
        } else {
          setError("الخبر غير موجود");
        }
      } catch (error) {
        console.error(
          "FETCH NEWS DETAILS ERROR:",
          error
        );

        setError(
          "حدث خطأ أثناء تحميل الخبر"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id, locale]);

  if (loading) {
    return (
      <div
        className={`flex min-h-screen items-center justify-center ${
          isDark
            ? "bg-gray-900"
            : "bg-gray-50"
        }`}
      >
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#c9a46a] border-t-transparent" />
      </div>
    );
  }

  if (error || !selectedArticle) {
    return (
      <div
        className={`min-h-screen ${
          isDark
            ? "bg-gray-900 text-white"
            : "bg-gray-50 text-gray-900"
        }`}
      >
        <Hero
          title="المقالات والأخبار"
          currentPage="المقالات والأخبار"
        />

        <div className="flex min-h-[400px] items-center justify-center px-6">
          <div className="rounded-3xl bg-red-50 px-10 py-8 text-center text-red-600">
            {error || "الخبر غير موجود"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark
          ? "bg-gray-900"
          : "bg-gray-50"
      }`}
    >
      <Hero
        title="المقالات والأخبار"
        currentPage="المقالات والأخبار"
      />

      <div className="flex w-full flex-col gap-8 px-4 pb-20 pt-28 sm:px-6 lg:px-10 xl:px-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedArticle._id}
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: 0.4,
            }}
            className={`overflow-hidden rounded-3xl shadow-lg transition-colors duration-300 ${
              isDark
                ? "bg-gray-800"
                : "bg-white"
            }`}
          >
            <div className="w-full overflow-hidden">
              <motion.img
                src={
                  selectedArticle.images?.[0] ||
                  ""
                }
                alt={selectedArticle.title}
                className="h-[350px] w-full object-cover sm:h-[450px] lg:h-[550px]"
                initial={{
                  scale: 1.05,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                }}
              />
            </div>

            <div className="p-6 sm:p-8">
              <h1
                className={`mb-3 text-right text-2xl font-bold transition-colors duration-300 sm:text-3xl lg:text-4xl ${
                  isDark
                    ? "text-white"
                    : "text-gray-900"
                }`}
              >
                {selectedArticle.title}
              </h1>

              <p
                className={`mb-5 text-right text-sm transition-colors duration-300 ${
                  isDark
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                {selectedArticle.date
                  ? new Date(
                      selectedArticle.date
                    ).toLocaleDateString(
                      locale
                    )
                  : ""}
              </p>

              <p
                className={`text-right leading-loose transition-colors duration-300 ${
                  isDark
                    ? "text-gray-300"
                    : "text-gray-700"
                }`}
              >
                {selectedArticle.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {news.length > 1 && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {news.map((article) => (
              <div
                key={article._id}
                onClick={() =>
                  setSelectedArticle(
                    article
                  )
                }
                className={`cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                  selectedArticle._id ===
                  article._id
                    ? "border-[#c9a46a] shadow-md"
                    : isDark
                    ? "border-gray-700 hover:border-gray-500"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img
                  src={
                    article.images?.[0] ||
                    ""
                  }
                  alt={article.title}
                  className="h-24 w-full object-cover sm:h-28"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}