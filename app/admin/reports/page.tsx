
"use client";

import { useCallback, useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import Link from "next/link";
import {
  FileText,
  RefreshCw,
  Trash2,
  CalendarDays,
  Image as ImageIcon,
  Search,
  X,
  Plus,
} from "lucide-react";

interface Report {
  _id: string;
  title: string;
  description: string;
  images: string[];
  date?: string;
}

export default function AdminReportsPage() {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/reports?locale=ar", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "فشل تحميل التقارير");
      }

      setReports(result.data || []);
    } catch (err) {
      console.error("FETCH REPORTS ERROR:", err);
      setError(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء تحميل التقارير"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "هل أنتِ متأكدة من حذف هذا التقرير؟"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      const response = await fetch(`/api/reports/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "فشل حذف التقرير");
      }

      setReports((prev) =>
        prev.filter((report) => report._id !== id)
      );

      if (selectedReport?._id === id) {
        setSelectedReport(null);
      }
    } catch (err) {
      console.error("DELETE REPORT ERROR:", err);
      setError(
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء حذف التقرير"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredReports = reports.filter((report) => {
    const query = search.trim().toLowerCase();

    return (
      report.title?.toLowerCase().includes(query) ||
      report.description?.toLowerCase().includes(query)
    );
  });

  const dateFormat = (date?: string) => {
    if (!date) return "غير محدد";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "غير محدد";
    }

    return parsedDate.toLocaleDateString("ar-EG");
  };

  return (
    <main
      dir="rtl"
      className={`min-h-screen p-4 transition-colors duration-300 sm:p-6 lg:p-10 ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-3 text-white">
                <FileText size={24} />
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl">
                جميع التقارير
              </h1>
            </div>

            <p className={isDark ? "text-gray-400" : "text-gray-500"}>
              عرض وإدارة التقارير المضافة على الموقع
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/report"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              إضافة تقرير جديد
            </Link>

            <button
              type="button"
              onClick={fetchReports}
              disabled={loading}
              className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition disabled:opacity-50 ${
                isDark
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              تحديث
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div
            className={`rounded-2xl border p-5 ${
              isDark
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
          >
            <p className={isDark ? "text-gray-400" : "text-gray-500"}>
              إجمالي التقارير
            </p>
            <p className="mt-2 text-3xl font-bold">
              {reports.length}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-5 ${
              isDark
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
          >
            <p className={isDark ? "text-gray-400" : "text-gray-500"}>
              نتائج البحث
            </p>
            <p className="mt-2 text-3xl font-bold">
              {filteredReports.length}
            </p>
          </div>
        </div>

        <div
          className={`mb-6 flex items-center gap-3 rounded-xl border px-4 ${
            isDark
              ? "border-gray-700 bg-gray-800"
              : "border-gray-200 bg-white"
          }`}
        >
          <Search size={19} className="shrink-0 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحثي عن تقرير بالعنوان أو الوصف..."
            className={`w-full bg-transparent py-4 text-sm outline-none ${
              isDark
                ? "text-white placeholder:text-gray-500"
                : "text-gray-900 placeholder:text-gray-400"
            }`}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="مسح البحث"
              className="text-gray-400 hover:text-gray-700"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {loading ? (
          <div
            className={`rounded-2xl border p-16 text-center ${
              isDark
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
          >
            <RefreshCw
              size={28}
              className="mx-auto mb-3 animate-spin text-blue-600"
            />
            <p className={isDark ? "text-gray-300" : "text-gray-500"}>
              جاري تحميل التقارير...
            </p>
          </div>
        ) : filteredReports.length === 0 ? (
          <div
            className={`rounded-2xl border p-16 text-center ${
              isDark
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
          >
            <FileText
              size={42}
              className="mx-auto mb-4 text-gray-400"
            />

            <h2 className="text-lg font-bold">
              {search
                ? "لا توجد نتائج مطابقة"
                : "لا توجد تقارير حتى الآن"}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {search
                ? "جرّبي البحث بكلمات مختلفة"
                : "يمكنك إضافة تقرير جديد من الزر الموجود بالأعلى"}
            </p>

            {!search && (
              <Link
                href="/admin/report"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus size={18} />
                إضافة أول تقرير
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredReports.map((report) => (
              <article
                key={report._id}
                className={`overflow-hidden rounded-2xl border shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                  isDark
                    ? "border-gray-700 bg-gray-800"
                    : "border-gray-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedReport(report)}
                  className="block w-full text-right"
                  aria-label={`عرض ${report.title}`}
                >
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    {report.images?.[0] ? (
                      <img
                        src={report.images[0]}
                        alt={report.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        <ImageIcon size={38} />
                      </div>
                    )}

                    {report.images?.length > 1 && (
                      <span className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1 text-xs text-white">
                        +{report.images.length - 1} صور
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <h2 className="line-clamp-2 min-h-14 text-lg font-bold">
                      {report.title}
                    </h2>

                    <p
                      className={`mt-2 line-clamp-3 min-h-[72px] text-sm leading-6 ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {report.description}
                    </p>
                  </div>
                </button>

                <div
                  className={`flex items-center justify-between gap-3 border-t px-5 py-4 ${
                    isDark
                      ? "border-gray-700"
                      : "border-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-2 text-xs text-gray-500">
                    <CalendarDays size={15} />
                    {dateFormat(report.date)}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDelete(report._id)}
                    disabled={deletingId === report._id}
                    className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                    {deletingId === report._id
                      ? "جاري الحذف..."
                      : "حذف"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedReport(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className={`max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl shadow-2xl ${
              isDark
                ? "bg-gray-800 text-white"
                : "bg-white text-gray-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200/20 p-5">
              <h2 className="text-xl font-bold">
                تفاصيل التقرير
              </h2>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                aria-label="إغلاق"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-200/20"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              {selectedReport.images?.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedReport.images.map((image, index) => (
                    <img
                      key={`${image}-${index}`}
                      src={image}
                      alt={`${selectedReport.title} ${index + 1}`}
                      className="max-h-72 w-full rounded-xl object-cover"
                    />
                  ))}
                </div>
              )}

              <h3 className="text-2xl font-bold">
                {selectedReport.title}
              </h3>

              <p className="whitespace-pre-wrap text-sm leading-8 text-gray-500">
                {selectedReport.description}
              </p>

              <p className="flex items-center gap-2 text-sm text-gray-400">
                <CalendarDays size={16} />
                {dateFormat(selectedReport.date)}
              </p>

              <div className="flex justify-end border-t border-gray-200/20 pt-4">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedReport._id)}
                  disabled={deletingId === selectedReport._id}
                  className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                >
                  <Trash2 size={17} />
                  {deletingId === selectedReport._id
                    ? "جاري الحذف..."
                    : "حذف التقرير"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}