"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Branch {
  _id: string;
  name: string;
  about: string;
  mainImage: string;
  mainAudio: string;
  vision: string[];
  mission: string[];
  goals: string[];
  images: string[];
  videos: string[];
}

export default function AdminBranchesPagePro() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editBranch, setEditBranch] = useState<Branch | null>(null);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [vision, setVision] = useState<string[]>([]);
  const [mission, setMission] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [mainImage, setMainImage] = useState<File | null>(null);
  const [mainAudio, setMainAudio] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreviews, setVideoPreviews] = useState<string[]>([]);

  const fetchBranches = async () => {
    try {
      setFetchLoading(true);

      const res = await fetch("/api/branches", {
        cache: "no-store",
      });

      const data = await res.json();

      if (data.success) {
        setBranches(data.data || []);
      } else {
        setError(data.message || "فشل تحميل الفروع");
      }
    } catch (error) {
      console.error(error);
      setError("حدث خطأ أثناء تحميل الفروع");
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const resetForm = () => {
    setName("");
    setAbout("");
    setVision([]);
    setMission([]);
    setGoals([]);
    setMainImage(null);
    setMainAudio(null);
    setImages([]);
    setVideos([]);
    setImagePreviews([]);
    setVideoPreviews([]);
    setError("");
  };

  const handleDelete = async (id: string) => {
    const confirmed = confirm("هل أنت متأكد من حذف هذا الفرع؟");

    if (!confirmed) {
      return;
    }

    try {
      const res = await fetch(`/api/branches/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "حدث خطأ أثناء حذف الفرع");
        return;
      }

      setBranches((prev) =>
        prev.filter((branch) => branch._id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء حذف الفرع");
    }
  };

  const openModal = (branch: Branch | null = null) => {
    setError("");
    setEditBranch(branch);

    if (branch) {
      setName(branch.name);
      setAbout(branch.about);
      setVision(branch.vision || []);
      setMission(branch.mission || []);
      setGoals(branch.goals || []);
      setMainImage(null);
      setMainAudio(null);
      setImages([]);
      setVideos([]);
      setImagePreviews(branch.images || []);
      setVideoPreviews(branch.videos || []);
    } else {
      resetForm();
      setEditBranch(null);
    }

    setModalOpen(true);
  };

  const closeModal = () => {
    if (loading) {
      return;
    }

    setModalOpen(false);
    resetForm();
    setEditBranch(null);
  };

  const handleImagesChange = (files: FileList | null) => {
    if (!files) {
      return;
    }

    const arr = Array.from(files);

    setImages(arr);

    setImagePreviews(
      arr.map((file) => URL.createObjectURL(file))
    );
  };

  const handleVideosChange = (files: FileList | null) => {
    if (!files) {
      return;
    }

    const arr = Array.from(files);

    setVideos(arr);

    setVideoPreviews(
      arr.map((file) => URL.createObjectURL(file))
    );
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("اسم الفرع مطلوب");
      return;
    }

    if (!about.trim()) {
      setError("وصف الفرع مطلوب");
      return;
    }

    if (!editBranch && !mainImage) {
      setError("الصورة الرئيسية مطلوبة");
      return;
    }

    if (!editBranch && !mainAudio) {
      setError("الصوت الرئيسي مطلوب");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("about", about.trim());
      formData.append("vision", JSON.stringify(vision));
      formData.append("mission", JSON.stringify(mission));
      formData.append("goals", JSON.stringify(goals));

      if (mainImage) {
        formData.append("mainImage", mainImage);
      }

      if (mainAudio) {
        formData.append("mainAudio", mainAudio);
      }

      images.forEach((image) => {
        formData.append("images", image);
      });

      videos.forEach((video) => {
        formData.append("videos", video);
      });

      const method = editBranch ? "PUT" : "POST";

      const url = editBranch
        ? `/api/branches/${editBranch._id}`
        : "/api/branches";

      const res = await fetch(url, {
        method,
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(
          data.message || "حدث خطأ أثناء حفظ الفرع"
        );
      }

      await fetchBranches();

      setModalOpen(false);
      resetForm();
      setEditBranch(null);
    } catch (error: any) {
      console.error(error);
      setError(
        error?.message || "حدث خطأ أثناء حفظ الفرع"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-12 px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold">
          إدارة الفروع
        </h1>

        <button
          onClick={() => openModal()}
          className="bg-[#F68048] text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
        >
          إضافة فرع جديد
        </button>
      </div>

      {error && !modalOpen && (
        <div className="mb-6 bg-red-100 text-red-700 border border-red-200 rounded-xl p-4">
          {error}
        </div>
      )}

      {fetchLoading ? (
        <div className="flex justify-center items-center py-20">
          <p className="text-lg font-semibold">
            جارٍ تحميل الفروع...
          </p>
        </div>
      ) : branches.length === 0 ? (
        <div className="bg-gray-100 rounded-3xl p-10 text-center">
          <p className="text-gray-600 text-lg">
            لا توجد فروع مضافة حتى الآن
          </p>

          <button
            onClick={() => openModal()}
            className="mt-5 bg-[#F68048] text-white px-6 py-3 rounded-xl"
          >
            إضافة أول فرع
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {branches.map((branch) => (
            <motion.div
              key={branch._id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden relative"
            >
              <img
                src={branch.mainImage}
                alt={branch.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-semibold mb-2">
                  {branch.name}
                </h2>

                <p className="text-gray-500 text-sm line-clamp-3">
                  {branch.about}
                </p>
              </div>

              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => openModal(branch)}
                  className="bg-[#F68048] text-white px-3 py-2 rounded-lg hover:opacity-90 transition"
                >
                  تعديل
                </button>

                <button
                  onClick={() => handleDelete(branch._id)}
                  className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  حذف
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-start pt-6 sm:pt-12 z-50 overflow-y-auto px-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-3xl p-5 sm:p-6 rounded-3xl shadow-xl relative mb-10"
          >
            <h2 className="text-2xl font-bold mb-5">
              {editBranch
                ? "تعديل الفرع"
                : "إضافة فرع جديد"}
            </h2>

            {error && (
              <div className="mb-5 bg-red-100 text-red-700 border border-red-200 rounded-xl p-4">
                {error}
              </div>
            )}

            <form
              className="space-y-5"
              onSubmit={handleSubmit}
            >
              <div>
                <label className="block mb-2 font-semibold">
                  اسم الفرع
                </label>

                <input
                  type="text"
                  placeholder="اسم الفرع"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#F68048]"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  عن الفرع
                </label>

                <textarea
                  placeholder="عن الفرع"
                  rows={4}
                  value={about}
                  onChange={(e) =>
                    setAbout(e.target.value)
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#F68048]"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  الرؤية
                </label>

                <input
                  type="text"
                  placeholder="مثال: الجودة, التطوير, الابتكار"
                  value={vision.join(",")}
                  onChange={(e) =>
                    setVision(
                      e.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean)
                    )
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  الرسالة
                </label>

                <input
                  type="text"
                  placeholder="مثال: خدمة العملاء, الجودة"
                  value={mission.join(",")}
                  onChange={(e) =>
                    setMission(
                      e.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean)
                    )
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  الأهداف
                </label>

                <input
                  type="text"
                  placeholder="مثال: التوسع, التطوير, النمو"
                  value={goals.join(",")}
                  onChange={(e) =>
                    setGoals(
                      e.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean)
                    )
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold">
                    الصورة الرئيسية
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file =
                        e.target.files?.[0] || null;

                      setMainImage(file);
                    }}
                    className="w-full border p-2 rounded-xl"
                    required={!editBranch}
                  />

                  {editBranch && (
                    <p className="text-xs text-gray-500 mt-2">
                      اتركيها فارغة للاحتفاظ بالصورة الحالية
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-semibold">
                    الصوت الرئيسي
                  </label>

                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      const file =
                        e.target.files?.[0] || null;

                      setMainAudio(file);
                    }}
                    className="w-full border p-2 rounded-xl"
                    required={!editBranch}
                  />

                  {editBranch && (
                    <p className="text-xs text-gray-500 mt-2">
                      اتركيه فارغًا للاحتفاظ بالصوت الحالي
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  صور المعرض
                </label>

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) =>
                    handleImagesChange(e.target.files)
                  }
                  className="w-full border p-2 rounded-xl"
                />
              </div>

              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {imagePreviews.map((src, index) => (
                    <img
                      key={`${src}-${index}`}
                      src={src}
                      alt={`preview-${index}`}
                      className="w-full h-24 object-cover rounded-xl"
                    />
                  ))}
                </div>
              )}

              <div>
                <label className="block mb-2 font-semibold">
                  فيديوهات الفرع
                </label>

                <input
                  type="file"
                  multiple
                  accept="video/*"
                  onChange={(e) =>
                    handleVideosChange(e.target.files)
                  }
                  className="w-full border p-2 rounded-xl"
                />
              </div>

              {videoPreviews.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {videoPreviews.map((src, index) => (
                    <video
                      key={`${src}-${index}`}
                      src={src}
                      className="w-full h-40 rounded-xl object-cover"
                      controls
                    />
                  ))}
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="px-5 py-3 bg-gray-300 rounded-xl hover:bg-gray-400 transition disabled:opacity-50"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-3 bg-[#F68048] text-white rounded-xl hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading
                    ? "جارٍ الحفظ..."
                    : editBranch
                    ? "حفظ التعديلات"
                    : "إضافة الفرع"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}