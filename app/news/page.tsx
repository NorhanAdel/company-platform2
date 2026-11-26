"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useTheme } from "../context/ThemeContext";
import NewsCard from "../_components/NewsCard";
import Hero from "../_components/Hero";

interface NewsItem {
  _id: string;
  title: string;
  description: string;
  date: string;
  images: string[];
}

const ITEMS_PER_PAGE = 6;

export default function NewsPage() {
  const { theme } = useTheme();
  const locale = useLocale();

  const isDark = theme !== "dark";

  const [page, setPage] = useState(1);
  const [news, setNews] = useState<NewsItem[]>([]);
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

        setNews(result.data || []);
        setPage(1);
      } catch (error) {
        console.error(
          "FETCH NEWS ERROR:",
          error
        );

        setError(
          "حدث خطأ أثناء تحميل الأخبار"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [locale]);

  const totalPages = Math.ceil(
    news.length / ITEMS_PER_PAGE
  );

  const start =
    (page - 1) * ITEMS_PER_PAGE;

  const currentNews = news.slice(
    start,
    start + ITEMS_PER_PAGE
  );

  const bgMain = isDark
    ? "bg-gray-900"
    : "bg-white";

  return (
    <>
      <Hero
        title="المقالات والأخبار"
        currentPage="المقالات والأخبار"
      />

      <div
        className={`min-h-screen w-full px-4 py-16 transition-colors duration-500 sm:px-8 lg:px-16 xl:px-28 ${bgMain}`}
      >
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-[#F68048]" />
          </div>
        )}

        {!loading && error && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="rounded-2xl bg-red-50 px-6 py-4 text-center text-red-600">
              {error}
            </div>
          </div>
        )}

        {!loading &&
          !error &&
          news.length === 0 && (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="rounded-2xl bg-gray-50 px-8 py-6 text-center text-gray-500">
                لا توجد أخبار حاليًا
              </div>
            </div>
          )}

        {!loading &&
          !error &&
          news.length > 0 && (
            <>
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                {currentNews.map((item) => (
                  <NewsCard
                    key={item._id}
                    news={{
                      ...item,
                      id: item._id,
                      image:
                        item.images?.[0] || "",
                    }}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-14 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setPage((prev) =>
                        Math.max(prev - 1, 1)
                      )
                    }
                    disabled={page === 1}
                    className="rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-[#F68048] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    السابق
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => {
                        const pageNumber =
                          index + 1;

                        return (
                          <button
                            key={pageNumber}
                            type="button"
                            onClick={() =>
                              setPage(
                                pageNumber
                              )
                            }
                            className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
                              page === pageNumber
                                ? "bg-[#F68048] text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((prev) =>
                        Math.min(
                          prev + 1,
                          totalPages
                        )
                      )
                    }
                    disabled={
                      page === totalPages
                    }
                    className="rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-[#F68048] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    التالي
                  </button>
                </div>
              )}
            </>
          )}
      </div>
    </>
  );
}