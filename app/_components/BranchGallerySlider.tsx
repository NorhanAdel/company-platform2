
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type BranchGallerySliderProps = {
  images: string[];
  theme?: string;
};

export default function BranchGallerySlider({
  images,
  theme,
}: BranchGallerySliderProps) {
  const isDark = theme === "dark";

  const validImages = (images || [])
    .filter((img) => typeof img === "string" && img.trim() !== "")
    .map((img) => img.trim());

  if (validImages.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full max-w-7xl mx-auto py-6 sm:py-10">
      <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8 md:mb-10">
        <div className="text-right">
          <span
            className={`block text-sm sm:text-base font-medium mb-2 ${
              isDark ? "text-gray-500" : "text-gray-400"
            }`}
          >
            معرض الصور
          </span>

          <h3
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold ${
              isDark ? "text-gray-900" : "text-white"
            }`}
          >
            صور الفرع
          </h3>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#F68048] mr-0 ml-auto" />
        </div>

        <div
          className={`hidden sm:flex items-center gap-2 text-sm ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}
        >
          <span>{validImages.length}</span>
          <span>صور</span>
        </div>
      </div>

      <div className="relative group">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={16}
          slidesPerView={1}
          navigation={{
            nextEl: ".branch-gallery-next",
            prevEl: ".branch-gallery-prev",
          }}
          pagination={{
            el: ".branch-gallery-pagination",
            clickable: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 18,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="branch-gallery !pb-12"
        >
          {validImages.map((img, i) => (
            <SwiperSlide key={`${img}-${i}`}>
              <div
                className={`relative h-[260px] sm:h-[300px] md:h-[340px] lg:h-[380px] overflow-hidden rounded-2xl sm:rounded-3xl ${
                  isDark
                    ? "bg-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.10)]"
                    : "bg-gray-800 shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
                }`}
              >
                <img
                  src={img}
                  alt={`صورة ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-110"
                  loading="lazy"
                  onError={() => {
                    console.error("Failed to load gallery image:", img);
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm sm:text-base font-semibold">
                      معرض الفرع
                    </span>

                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-bold border border-white/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          className={`branch-gallery-prev absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 ${
            isDark
              ? "bg-white/90 border-gray-200 text-gray-900 hover:bg-[#F68048] hover:text-white hover:border-[#F68048]"
              : "bg-slate-900/90 border-slate-700 text-white hover:bg-[#F68048] hover:border-[#F68048]"
          }`}
          aria-label="الصورة السابقة"
        >
          <span className="text-2xl leading-none">‹</span>
        </button>

        <button
          type="button"
          className={`branch-gallery-next absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 ${
            isDark
              ? "bg-white/90 border-gray-200 text-gray-900 hover:bg-[#F68048] hover:text-white hover:border-[#F68048]"
              : "bg-slate-900/90 border-slate-700 text-white hover:bg-[#F68048] hover:border-[#F68048]"
          }`}
          aria-label="الصورة التالية"
        >
          <span className="text-2xl leading-none">›</span>
        </button>
      </div>

      <div className="flex items-center justify-center mt-2">
        <div className="branch-gallery-pagination flex items-center justify-center gap-2 min-h-[20px]" />
      </div>

      <style jsx global>{`
        .branch-gallery-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          opacity: 1;
          transition: all 0.3s ease;
          background: ${isDark ? "#d1d5db" : "#475569"};
        }

        .branch-gallery-pagination .swiper-pagination-bullet-active {
          width: 28px;
          background: #f68048;
        }

        .branch-gallery .swiper-slide {
          transition: transform 0.4s ease;
        }

        .branch-gallery .swiper-slide-active {
          transform: translateY(-3px);
        }

        @media (max-width: 640px) {
          .branch-gallery-prev,
          .branch-gallery-next {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
