"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type NewsItem = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  createdAt: string;
};

export default function AdminNewsManagement() {
  const router = useRouter();

  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/news");

      if (!res.ok) {
        throw new Error("فشل تحميل الأخبار");
      }

      const data = await res.json();
      setNews(data.data ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ أثناء تحميل الأخبار"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الخبر؟")) return;

    try {
      const res = await fetch(`/api/news/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("فشل الحذف");
      }

      setNews((currentNews) =>
        currentNews.filter((item) => item._id !== id)
      );

      alert("تم حذف الخبر بنجاح");
    } catch (err: unknown) {
      alert(
        err instanceof Error ? err.message : "حدث خطأ أثناء حذف الخبر"
      );
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto my-28">
      <h1 className="text-2xl font-bold mb-6 text-center">
        إدارة الأخبار
      </h1>

      <div className="flex justify-end mb-6">
        <button
          onClick={() => router.push("/admin/news")}
          className="bg-[#F68048] text-white px-6 py-2 rounded-lg hover:bg-green-700 transition shadow"
        >
          + إضافة خبر
        </button>
      </div>

      {loading && (
        <p className="text-center py-10">جارٍ التحميل...</p>
      )}

      {error && (
        <div className="text-center py-10 text-red-500">
          <p>{error}</p>
          <button
            onClick={fetchNews}
            className="mt-4 px-4 py-2 rounded-lg bg-gray-200 text-gray-800"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {!loading && !error && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {news.map((item) => (
            <motion.div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:-translate-y-2"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {item.images?.[0] && (
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-4">
                <h2 className="font-bold text-lg mb-2 text-gray-900">
                  {item.title}
                </h2>

                <p className="text-gray-600 text-sm mb-2 line-clamp-3">
                  {item.description}
                </p>

                <p className="text-gray-400 text-xs mb-4">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("ar-EG")
                    : ""}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      router.push(`/admin/news/${item._id}/edit`)
                    }
                    className="flex-1 bg-[#F68048] text-white py-2 rounded hover:bg-orange-600 transition"
                  >
                    تعديل
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                  >
                    حذف
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {news.length === 0 && (
            <p className="col-span-full text-center py-10 text-gray-500">
              لا توجد أخبار حتى الآن.
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}