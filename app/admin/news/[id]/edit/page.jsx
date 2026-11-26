"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditNewsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [loading, setLoading] = useState(true);

  // ================= Fetch Single News =================
  useEffect(() => {
    if (!id) return;

    const fetchNews = async () => {
      try {
        const res = await fetch(`/api/news/${id}`);
        const data = await res.json();

        if (data.success) {
          setTitle(data.data.title);
          setDescription(data.data.description);
          setCurrentImage(data.data.images?.[0] || "");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  // ================= Save Changes =================
  const handleSave = async () => {
    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);

      // لو تم اختيار صورة جديدة
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await fetch(`/api/news/${id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("تم تعديل الخبر بنجاح");
        router.push("/admin/news");
      } else {
        alert("حدث خطأ أثناء التعديل");
      }
    } catch (error) {
      console.error(error);
      alert("فشل الاتصال بالسيرفر");
    }
  };

  if (loading) {
    return <p className="text-center py-10">جارٍ التحميل...</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto my-20 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">تعديل الخبر</h1>

      <div className="flex flex-col gap-4">
        <label>العنوان</label>
        <input
          type="text"
          className="border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>الوصف</label>
        <textarea
          className="border p-2 rounded h-32"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>تغيير الصورة (اختياري)</label>
        <input
          type="file"
          accept="image/*"
          className="border p-2 rounded"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        {/* عرض الصورة الحالية */}
        {currentImage && !imageFile && (
          <img
            src={currentImage}
            alt="الصورة الحالية"
            className="w-full h-48 object-cover rounded"
          />
        )}

        {/* عرض معاينة الصورة الجديدة */}
        {imageFile && (
          <img
            src={URL.createObjectURL(imageFile)}
            alt="معاينة"
            className="w-full h-48 object-cover rounded"
          />
        )}

        <button
          onClick={handleSave}
          className="bg-green-600 text-white py-2 rounded mt-4 hover:bg-green-700 transition"
        >
          حفظ التعديلات
        </button>
      </div>
    </div>
  );
}
