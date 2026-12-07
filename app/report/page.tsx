
"use client";

import NewsHero from "../_components/NewsHero";
import LatestNews from "../_components/LatestNews";
import BranchSideCard from "../_components/BranchSideCard";
import Hero from "../_components/Hero";
import { useTheme } from "../context/ThemeContext";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";

interface ReportItem {
  _id: string;
  title: string;
  description: string;
  date?: string;
  createdAt?: string;
  images: string[];
}

export default function ReportPage() {
  const { theme } = useTheme();
  const locale = useLocale();

  const isDark = theme !== "dark";

  const [reports, setReports] = useState<ReportItem[]>([]);
  const [mainReport, setMainReport] = useState<ReportItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchReports = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/reports?locale=${encodeURIComponent(locale)}`,
          {
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch reports"
          );
        }

        const data: ReportItem[] = Array.isArray(result.data)
          ? result.data.map((report: ReportItem) => ({
              ...report,
              images: Array.isArray(report.images)
                ? report.images.filter(
                    (image) =>
                      typeof image === "string" && image.trim()
                  )
                : [],
            }))
          : [];

        if (!isMounted) return;

        setReports(data);
        setMainReport(data.length > 0 ? data[0] : null);
      } catch (error) {
        console.error("FETCH REPORTS ERROR:", error);

        if (isMounted) {
          setError("حدث خطأ أثناء تحميل التقارير");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchReports();

    return () => {
      isMounted = false;
    };
  }, [locale]);

  const bgMain = isDark ? "bg-gray-900" : "bg-gray-50";

  const sideReports = reports
    .filter((report) => report._id !== mainReport?._id)
    .slice(0, 3);

  const handleSelectNews = (item: any) => {
    const selected = reports.find(
      (report) => report._id === item.id
    );

    if (selected) {
      setMainReport(selected);
    }
  };

  return (
    <div
      className={`${bgMain} min-h-screen transition-colors duration-500`}
    >
      <Hero
        title="التقارير"
        currentPage="التقارير"
      />

      {loading && (
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-lg font-medium">
            جاري تحميل التقارير...
          </div>
        </div>
      )}

      {!loading && error && (
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-red-500">{error}</p>
        </div>
      )}

      {!loading && !error && reports.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-gray-500">
            لا توجد تقارير حالياً
          </p>
        </div>
      )}

      {!loading && !error && mainReport && (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 pt-24 lg:grid-cols-5">
          <div className="space-y-10 lg:col-span-3">
            <NewsHero
              news={{
                ...mainReport,
                id: mainReport._id,
                image: mainReport.images[0] || "",
              }}
            />
          </div>

          <div className="space-y-8 lg:col-span-2">
            <LatestNews
              news={sideReports.map((item) => ({
                ...item,
                id: item._id,
                date: item.date || item.createdAt || "",
                image: item.images[0] || "",
              }))}
              onSelectNews={handleSelectNews}
            />

            <BranchSideCard />
          </div>
        </div>
      )}
    </div>
  );
}
