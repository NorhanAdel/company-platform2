
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpLeft,
} from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import "swiper/css";
import { useTheme } from "../context/ThemeContext";

interface Article {
  id: string;
  title: string;
  description: string;
  image: string;
  images: string[];
  date?: string;
}

function getLocalizedText(
  value: any,
  locale: string
): string {
  if (typeof value === "string") return value;

  if (!value) return "";

  return (
    value[locale] ||
    value.ar ||
    value.en ||
    ""
  );
}

export default function BlogSwiperAlt() {
  const [swiper, setSwiper] = useState<any>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { theme } = useTheme();
  const t = useTranslations("blog");
  const locale = useLocale();

  const isLight = theme === "light";

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/news?locale=${locale}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Failed to fetch articles");
        }

        const formattedArticles: Article[] = (
          result.data || []
        ).map((item: any) => ({
          id: String(item._id),
          title: getLocalizedText(item.title, locale),
          description: getLocalizedText(
            item.description,
            locale
          ),
          images: Array.isArray(item.images)
            ? item.images
            : [],
          image: item.images?.[0] || "",
          date: item.createdAt || item.date || "",
        }));

        setArticles(formattedArticles);
      } catch (err) {
        console.error("BLOG FETCH ERROR:", err);
        setError("تعذر تحميل الأخبار حالياً");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [locale]);

  return (
    <section
      className={`relative w-full overflow-hidden py-16 sm:py-20 md:py-24 lg:py-28 transition-all duration-500 ${
        isLight
          ? "bg-gradient-to-b from-white via-[#f5f7ff] to-white"
          : "bg-[#050b18]"
      }`}
    >
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[500px] sm:w-[700px] lg:w-[900px] h-[300px] sm:h-[400px] rounded-full blur-3xl pointer-events-none ${
          isLight ? "bg-blue-500/10" : "bg-blue-600/10"
        }`}
      />

      <div className="relative max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12 md:mb-14">
          <div className="max-w-2xl">
            <p
              className={`text-sm sm:text-base font-medium mb-3 ${
                isLight ? "text-blue-600" : "text-blue-400"
              }`}
            >
              {t("subtitle")}
            </p>

            <h2
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight ${
                isLight ? "text-gray-950" : "text-white"
              }`}
            >
              {t("title")}
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                isLight
                  ? "border-gray-300 text-gray-800 hover:bg-gray-900 hover:text-white"
                  : "border-white/20 text-white hover:bg-white hover:text-gray-900"
              }`}
            >
              <ChevronRight size={21} />
            </button>

            <button
              type="button"
              onClick={() => swiper?.slideNext()}
              aria-label="Next"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                isLight
                  ? "border-gray-300 text-gray-800 hover:bg-gray-900 hover:text-white"
                  : "border-white/20 text-white hover:bg-white hover:text-gray-900"
              }`}
            >
              <ChevronLeft size={21} />
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-[#F68048] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && error && (
          <p className="text-center text-red-500 py-16">
            {error}
          </p>
        )}

        {!loading && !error && articles.length === 0 && (
          <p
            className={`text-center py-16 ${
              isLight ? "text-gray-500" : "text-gray-300"
            }`}
          >
            لا توجد أخبار حالياً
          </p>
        )}

        {!loading && articles.length > 0 && (
          <Swiper
            key={locale}
            onSwiper={setSwiper}
            loop={articles.length > 2}
            centeredSlides
            slidesPerView={1}
            spaceBetween={18}
            breakpoints={{
              640: {
                slidesPerView: 1.25,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1.6,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 2.2,
                spaceBetween: 26,
              },
              1280: {
                slidesPerView: 2.7,
                spaceBetween: 30,
              },
              1536: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            className="!overflow-visible"
          >
            {articles.map((slide) => (
              <SwiperSlide key={slide.id}>
                {({ isActive }) => (
                  <article
                    className={`group relative h-[430px] sm:h-[470px] md:h-[500px] lg:h-[540px] overflow-hidden rounded-[28px] sm:rounded-[34px] transition-all duration-700 ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-[0.88] opacity-45"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: slide.image
                          ? `url("${slide.image}")`
                          : "linear-gradient(135deg,#172554,#0f172a)",
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                    <div className="absolute inset-x-0 top-0 flex justify-between items-start p-5 sm:p-6">
                      <div className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                        <span className="text-xs sm:text-sm font-medium text-white">
                          {t("title")}
                        </span>
                      </div>

                      <Link
                        href={`/${locale}/news/${slide.id}`}
                        aria-label={slide.title}
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center text-gray-900 transition-transform duration-300 hover:scale-110"
                      >
                        <ArrowUpLeft size={20} />
                      </Link>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8 lg:p-9">
                      <div className="max-w-xl">
                        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight line-clamp-3 drop-shadow-lg">
                          {slide.title}
                        </h3>

                        <Link
                          href={`/${locale}/news/${slide.id}`}
                          className={`inline-flex items-center gap-2 mt-5 sm:mt-6 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                            isLight
                              ? "bg-blue-600 text-white hover:bg-blue-700"
                              : "bg-white text-gray-900 hover:bg-gray-100"
                          }`}
                        >
                          {t("readMore")}
                          <ArrowUpLeft size={17} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        {!loading && articles.length > 0 && (
          <div className="flex md:hidden justify-center items-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous"
              className={`w-11 h-11 rounded-full border flex items-center justify-center ${
                isLight
                  ? "border-gray-300 text-gray-800"
                  : "border-white/20 text-white"
              }`}
            >
              <ChevronRight size={19} />
            </button>

            <button
              type="button"
              onClick={() => swiper?.slideNext()}
              aria-label="Next"
              className={`w-11 h-11 rounded-full border flex items-center justify-center ${
                isLight
                  ? "border-gray-300 text-gray-800"
                  : "border-white/20 text-white"
              }`}
            >
              <ChevronLeft size={19} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
