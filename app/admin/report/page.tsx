"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

interface Report {
  _id: string;
  title: string;
  description: string;
  images: string[];
  date?: string;
}

export default function AdminReportPage() {
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  const [reports, setReports] = useState<Report[]>([]);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchReports = async () => {
    try {
      setFetching(true);
      setErrorMsg("");

      const response = await fetch(
        "/api/reports?locale=ar",
        {
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "فشل تحميل التقارير"
        );
      }

      setReports(result.data || []);
    } catch (error) {
      console.error("FETCH REPORTS ERROR:", error);

      setErrorMsg(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء تحميل التقارير"
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleImagesChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(
      event.target.files || []
    );

    const validFiles = files.filter(
      (file) => file.type.startsWith("image/")
    );

    if (validFiles.length !== files.length) {
      setErrorMsg(
        "يمكن رفع ملفات الصور فقط"
      );
    }

    const oversized = validFiles.some(
      (file) => file.size > 10 * 1024 * 1024
    );

    if (oversized) {
      setErrorMsg(
        "حجم الصورة يجب ألا يتجاوز 10MB"
      );
      return;
    }

    setImages(validFiles);

    const previews = validFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!title.trim()) {
      setErrorMsg("من فضلك أدخلي عنوان التقرير");
      return;
    }

    if (!description.trim()) {
      setErrorMsg(
        "من فضلك أدخلي وصف التقرير"
      );
      return;
    }

    if (images.length === 0) {
      setErrorMsg(
        "من فضلك اختاري صورة واحدة على الأقل"
      );
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");
      setSuccessMsg("");

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append(
        "description",
        description.trim()
      );

      images.forEach((image) => {
        formData.append("images", image);
      });

      const response = await fetch(
        "/api/reports",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "فشل إضافة التقرير"
        );
      }

      setSuccessMsg(
        "تم إضافة التقرير وترجمته بنجاح"
      );

      setTitle("");
      setDescription("");
      setImages([]);
      setPreviewImages([]);

      const fileInput =
        document.getElementById(
          "report-images"
        ) as HTMLInputElement | null;

      if (fileInput) {
        fileInput.value = "";
      }

      await fetchReports();

      setTimeout(() => {
        setSuccessMsg("");
      }, 3000);
    } catch (error) {
      console.error(
        "CREATE REPORT ERROR:",
        error
      );

      setErrorMsg(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء إضافة التقرير"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (
    id: string
  ) => {
    const confirmed = window.confirm(
      "هل أنتِ متأكدة من حذف هذا التقرير؟"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setErrorMsg("");
      setSuccessMsg("");

      const response = await fetch(
        `/api/reports/${id}`,
        {
          method: "DELETE",
        }
      );

      const result =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            "فشل حذف التقرير"
        );
      }

      setReports((prev) =>
        prev.filter(
          (report) =>
            report._id !== id
        )
      );

      setSuccessMsg(
        "تم حذف التقرير بنجاح"
      );

      setTimeout(() => {
        setSuccessMsg("");
      }, 3000);
    } catch (error) {
      console.error(
        "DELETE REPORT ERROR:",
        error
      );

      setErrorMsg(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء حذف التقرير"
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 md:p-10 ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold">
            إدارة التقارير
          </h1>

          <p
            className={`mt-2 ${
              isDark
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            إضافة وإدارة تقارير المجموعة
          </p>
        </div>

        {successMsg && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        <div
          className={`mb-12 rounded-2xl border p-6 shadow-sm md:p-8 ${
            isDark
              ? "border-gray-700 bg-gray-800"
              : "border-gray-200 bg-white"
          }`}
        >
          <div className="mb-7">
            <h2 className="text-xl font-bold">
              إضافة تقرير جديد
            </h2>

            <p
              className={`mt-1 text-sm ${
                isDark
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              أدخلي البيانات بالعربية وسيتم
              إنشاء الترجمات تلقائيًا.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="report-title"
                className="mb-2 block text-sm font-semibold"
              >
                عنوان التقرير
              </label>

              <input
                id="report-title"
                type="text"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                placeholder="اكتبي عنوان التقرير"
                className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-500 ${
                  isDark
                    ? "border-gray-600 bg-gray-900 text-white placeholder:text-gray-500"
                    : "border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="report-description"
                className="mb-2 block text-sm font-semibold"
              >
                وصف التقرير
              </label>

              <textarea
                id="report-description"
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                placeholder="اكتبي وصف التقرير"
                rows={7}
                className={`w-full resize-none rounded-xl border px-4 py-3 outline-none transition focus:border-blue-500 ${
                  isDark
                    ? "border-gray-600 bg-gray-900 text-white placeholder:text-gray-500"
                    : "border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="report-images"
                className="mb-2 block text-sm font-semibold"
              >
                صور التقرير
              </label>

              <input
                id="report-images"
                type="file"
                accept="image/*"
                multiple
                onChange={
                  handleImagesChange
                }
                className={`block w-full rounded-xl border p-3 text-sm ${
                  isDark
                    ? "border-gray-600 bg-gray-900"
                    : "border-gray-300 bg-white"
                }`}
              />

              <p className="mt-2 text-xs text-gray-500">
                الحد الأقصى لحجم الصورة الواحدة
                10MB
              </p>
            </div>

            {previewImages.length > 0 && (
              <div>
                <p className="mb-3 text-sm font-semibold">
                  معاينة الصور
                </p>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {previewImages.map(
                    (image, index) => (
                      <div
                        key={image}
                        className="overflow-hidden rounded-xl border"
                      >
                        <img
                          src={image}
                          alt={`Preview ${index + 1}`}
                          className="h-36 w-full object-cover"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "جاري إضافة التقرير..."
                : "إضافة التقرير"}
            </button>
          </form>
        </div>

        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                التقارير الحالية
              </h2>

              <p
                className={`mt-1 text-sm ${
                  isDark
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                إجمالي التقارير:{" "}
                {reports.length}
              </p>
            </div>

            <button
              type="button"
              onClick={fetchReports}
              disabled={fetching}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                isDark
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              {fetching
                ? "جاري التحديث..."
                : "تحديث"}
            </button>
          </div>

          {fetching ? (
            <div
              className={`rounded-2xl border p-12 text-center ${
                isDark
                  ? "border-gray-700 bg-gray-800"
                  : "border-gray-200 bg-white"
              }`}
            >
              جاري تحميل التقارير...
            </div>
          ) : reports.length === 0 ? (
            <div
              className={`rounded-2xl border p-12 text-center ${
                isDark
                  ? "border-gray-700 bg-gray-800"
                  : "border-gray-200 bg-white"
              }`}
            >
              <p className="text-gray-500">
                لا توجد تقارير حتى الآن
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {reports.map((report) => (
                <div
                  key={report._id}
                  className={`overflow-hidden rounded-2xl border shadow-sm ${
                    isDark
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="h-52 overflow-hidden">
                    {report.images?.[0] ? (
                      <img
                        src={
                          report.images[0]
                        }
                        alt={report.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gray-100 text-sm text-gray-500">
                        لا توجد صورة
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="line-clamp-2 text-lg font-bold">
                      {report.title}
                    </h3>

                    <p
                      className={`mt-3 line-clamp-3 text-sm leading-7 ${
                        isDark
                          ? "text-gray-400"
                          : "text-gray-600"
                      }`}
                    >
                      {report.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <p className="text-xs text-gray-400">
                        {report.date
                          ? new Date(
                              report.date
                            ).toLocaleDateString(
                              "ar-EG"
                            )
                          : "-"}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(
                            report._id
                          )
                        }
                        disabled={
                          deletingId ===
                          report._id
                        }
                        className="rounded-xl bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId ===
                        report._id
                          ? "جاري الحذف..."
                          : "حذف"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}