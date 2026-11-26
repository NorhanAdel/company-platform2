"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface NewsItem {
  _id: string;
  title: string;
  description: string;
  date: string;
  images: string[];
}

export default function AddNewsPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [newsList, setNewsList] = useState<NewsItem[]>([]);

  const fetchNews = async () => {
    try {
      const response = await fetch("/api/news?locale=ar", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "فشل تحميل الأخبار"
        );
      }

      const normalizedNews: NewsItem[] = (data.data || []).map(
        (item: any) => ({
          _id: String(item._id),
          title:
            typeof item.title === "string"
              ? item.title
              : item.title?.ar ||
                item.title?.en ||
                "",
          description:
            typeof item.description === "string"
              ? item.description
              : item.description?.ar ||
                item.description?.en ||
                "",
          date: item.date || item.createdAt || "",
          images: Array.isArray(item.images)
            ? item.images
            : [],
        })
      );

      setNewsList(normalizedNews);
    } catch (error) {
      console.error("FETCH NEWS ERROR:", error);
      setErrorMsg("حدث خطأ أثناء تحميل الأخبار");
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);

    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [image]);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] || null;

    if (!file) {
      setImage(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setErrorMsg("من فضلك اختاري صورة صحيحة");
      setImage(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("حجم الصورة يجب ألا يتجاوز 10MB");
      setImage(null);
      return;
    }

    setErrorMsg("");
    setImage(file);
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setSuccessMsg("");
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("من فضلك أدخلي عنوان الخبر");
      return;
    }

    if (!description.trim()) {
      setErrorMsg("من فضلك أدخلي وصف الخبر");
      return;
    }

    if (!date) {
      setErrorMsg("من فضلك اختاري تاريخ الخبر");
      return;
    }

    if (!image) {
      setErrorMsg("من فضلك اختاري صورة الخبر");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("date", date);
      formData.append("images", image);

      const response = await fetch("/api/news", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "حدث خطأ أثناء إضافة الخبر"
        );
      }

      const newNews: NewsItem = {
        _id: String(data.data?._id),

        title:
          typeof data.data?.title === "string"
            ? data.data.title
            : data.data?.title?.ar || title.trim(),

        description:
          typeof data.data?.description === "string"
            ? data.data.description
            : data.data?.description?.ar ||
              description.trim(),

        date: data.data?.date || date,

        images: Array.isArray(data.data?.images)
          ? data.data.images
          : [],
      };

      setNewsList((prev) => [newNews, ...prev]);

      setTitle("");
      setDescription("");
      setDate("");
      setImage(null);
      setPreview(null);

      const fileInput = document.getElementById(
        "news-image"
      ) as HTMLInputElement | null;

      if (fileInput) {
        fileInput.value = "";
      }

      setSuccessMsg(
        "تم إضافة الخبر وترجمته بنجاح!"
      );

      setTimeout(() => {
        setSuccessMsg("");
      }, 5000);

      await fetchNews();
    } catch (error) {
      console.error("ADD NEWS ERROR:", error);

      setErrorMsg(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء إرسال الخبر"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-12 max-w-6xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="mb-12 text-center"
      >
        <h1 className="mb-3 text-3xl font-extrabold text-gray-800 sm:text-4xl lg:text-5xl">
          لوحة إدارة الأخبار
        </h1>

        <p className="text-base text-gray-500 sm:text-lg">
          أضف، عدّل، واطلع على أحدث الأخبار بسهولة
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="space-y-6 rounded-3xl bg-white p-5 shadow-xl sm:p-8"
      >
        {successMsg && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="rounded-xl bg-green-100 p-4 text-center font-medium text-green-800 shadow"
          >
            {successMsg}
          </motion.div>
        )}

        {errorMsg && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="rounded-xl bg-red-100 p-4 text-center font-medium text-red-700 shadow"
          >
            {errorMsg}
          </motion.div>
        )}

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            عنوان الخبر
          </label>

          <input
            type="text"
            placeholder="اكتب عنوان الخبر بالعربية"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-2xl border border-gray-300 p-4 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            required
          />

          <p className="mt-2 text-xs text-gray-400">
            سيتم ترجمة العنوان تلقائيًا إلى الإنجليزية
            والفرنسية والروسية والصينية.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            وصف الخبر
          </label>

          <textarea
            placeholder="اكتب وصف الخبر بالعربية"
            rows={4}
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full resize-none rounded-2xl border border-gray-300 p-4 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            required
          />

          <p className="mt-2 text-xs text-gray-400">
            سيتم ترجمة الوصف تلقائيًا إلى اللغات الأخرى.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            تاريخ الخبر
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-2xl border border-gray-300 p-4 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            صورة الخبر
          </label>

          <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50">
            <input
              id="news-image"
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
              required={!image}
            />

            <div className="flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                📷
              </div>

              <p className="font-medium text-gray-500">
                {image
                  ? image.name
                  : "اضغط هنا لرفع الصورة"}
              </p>

              <p className="text-xs text-gray-400">
                JPG, PNG, WEBP - الحد الأقصى 10MB
              </p>
            </div>
          </label>
        </div>

        {preview && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="rounded-2xl bg-gray-50 p-4 text-center"
          >
            <p className="mb-3 text-sm font-semibold text-gray-600">
              معاينة الصورة
            </p>

            <img
              src={preview}
              alt="Preview"
              className="mx-auto max-h-72 max-w-full rounded-xl object-cover shadow-lg"
            />
          </motion.div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-[#F68048] py-4 font-semibold text-white shadow-lg transition hover:bg-[#e96f38] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "جاري الترجمة والنشر..."
            : "نشر الخبر"}
        </button>
      </motion.form>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        className="mt-16"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              أحدث الأخبار
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              الأخبار التي تمت إضافتها إلى الموقع
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            {newsList.length} خبر
          </span>
        </div>

        {newsList.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-lg">
            <p className="text-gray-500">
              لا توجد أخبار مضافة حتى الآن
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsList.map((news) => (
              <motion.div
                key={news._id}
                whileHover={{
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="cursor-pointer overflow-hidden rounded-3xl bg-white shadow-lg transition"
              >
                {news.images?.[0] && (
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={news.images[0]}
                      alt={news.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
                      <h3 className="line-clamp-2 text-lg font-semibold text-white">
                        {news.title}
                      </h3>
                    </div>
                  </div>
                )}

                <div className="p-5">
                  <p className="mb-3 line-clamp-3 text-sm leading-6 text-gray-500">
                    {news.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-400">
                      {news.date
                        ? new Date(
                            news.date
                          ).toLocaleDateString(
                            "ar-EG"
                          )
                        : "-"}
                    </p>

                    <span className="text-xs font-semibold text-[#F68048]">
                      خبر
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}