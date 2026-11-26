"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "../context/ThemeContext";
import {
  Phone,
  Mail,
  MapPin,
  Upload,
  CheckCircle2,
  Send,
  Loader2,
} from "lucide-react";
import Hero from "../_components/Hero";

export default function Careers() {
  const t = useTranslations("careers");
  const { theme } = useTheme();

  const isDark = theme !== "dark";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    job: "",
    cv: null as File | null,
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    job: "",
    cv: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    if (!file) return;

    if (file.type !== "application/pdf") {
      setErrors((prev) => ({
        ...prev,
        cv: "Please upload a PDF file",
      }));

      setForm((prev) => ({
        ...prev,
        cv: null,
      }));

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        cv: "File size must be less than 5MB",
      }));

      setForm((prev) => ({
        ...prev,
        cv: null,
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      cv: file,
    }));

    setErrors((prev) => ({
      ...prev,
      cv: "",
    }));
  };

  const validate = () => {
    const newErrors = {
      name: "",
      phone: "",
      job: "",
      cv: "",
    };

    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = t("errors.name");
      valid = false;
    }

    if (!form.phone.trim()) {
      newErrors.phone = t("errors.phone");
      valid = false;
    }

    if (!form.job) {
      newErrors.job = t("errors.job");
      valid = false;
    }

    if (!form.cv) {
      newErrors.cv = t("errors.cv");
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSuccess(false);

    if (!validate()) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("phone", form.phone);
      formData.append("job", form.job);

      if (form.cv) {
        formData.append("cv", form.cv);
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Failed to submit application"
        );
      }

      setSuccess(true);

      setForm({
        name: "",
        phone: "",
        job: "",
        cv: null,
      });

      const fileInput = document.getElementById(
        "cv"
      ) as HTMLInputElement | null;

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("APPLICATION SUBMIT ERROR:", error);

      setErrors((prev) => ({
        ...prev,
        cv: t("errors.submit"),
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className={`min-h-screen  py-16 transition-colors duration-300 sm:px-6  ${
        isDark
          ? "bg-slate-950 text-white"
          : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      <Hero
        title={t("heroTitle")}
        currentPage={t("heroTitle")}
      />
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <span
            className={`mb-4 inline-block rounded-full px-4 py-2 text-sm font-semibold ${
              isDark
                ? "bg-white/10 text-blue-300"
                : "bg-blue-50 text-blue-600"
            }`}
          >
            {t("heroBadge")}
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {t("heroTitle")}
          </h1>

          <p
            className={`mx-auto mt-5 max-w-2xl text-base leading-8 sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {t("heroDescription")}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          <div className="space-y-5">

            <div
              className={`rounded-3xl p-7 shadow-sm ${
                isDark
                  ? "border border-white/10 bg-white/[0.04]"
                  : "border border-slate-200 bg-white"
              }`}
            >
              <h2 className="text-2xl font-bold">
                {t("cards.title")}
              </h2>

              <p
                className={`mt-3 leading-7 ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {t("cards.description")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">

              <div
                className={`rounded-2xl p-5 ${
                  isDark
                    ? "border border-white/10 bg-white/[0.04]"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <Phone
                  className="mb-4 text-blue-500"
                  size={25}
                />

                <p className="text-sm font-semibold">
                  {t("cards.phone")}
                </p>

                <p
                  className={`mt-1 text-sm ${
                    isDark
                      ? "text-slate-300"
                      : "text-slate-500"
                  }`}
                >
                  +966 11 232 0242
                </p>
              </div>

              <div
                className={`rounded-2xl p-5 ${
                  isDark
                    ? "border border-white/10 bg-white/[0.04]"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <Mail
                  className="mb-4 text-blue-500"
                  size={25}
                />

                <p className="text-sm font-semibold">
                  {t("cards.email")}
                </p>

                <p
                  className={`mt-1 text-sm ${
                    isDark
                      ? "text-slate-300"
                      : "text-slate-500"
                  }`}
                >
                  info@aldhaheri.com
                </p>
              </div>

              <div
                className={`rounded-2xl p-5 ${
                  isDark
                    ? "border border-white/10 bg-white/[0.04]"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <MapPin
                  className="mb-4 text-blue-500"
                  size={25}
                />

                <p className="text-sm font-semibold">
                  {t("cards.location")}
                </p>

                <p
                  className={`mt-1 text-sm ${
                    isDark
                      ? "text-slate-300"
                      : "text-slate-500"
                  }`}
                >
                  Riyadh, Saudi Arabia
                </p>
              </div>

            </div>
          </div>

          <div
            className={`rounded-3xl p-6 shadow-xl sm:p-8 lg:p-10 ${
              isDark
                ? "border border-white/10 bg-white/[0.05]"
                : "border border-slate-200 bg-white"
            }`}
          >

            <div className="mb-8">
              <h2 className="text-2xl font-bold sm:text-3xl">
                {t("applyTitle")}
              </h2>

              <p
                className={`mt-2 text-sm ${
                  isDark
                    ? "text-slate-300"
                    : "text-slate-500"
                }`}
              >
                {t("form.description")}
              </p>
            </div>

            {success && (
              <div
                className={`mb-6 flex items-center gap-3 rounded-2xl p-4 ${
                  isDark
                    ? "bg-emerald-500/10 text-emerald-300"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <CheckCircle2 size={22} />

                <span className="text-sm font-semibold">
                  {t("success")}
                </span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("form.name")}
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("form.namePlaceholder")}
                  className={`w-full rounded-2xl border px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500/20 ${
                    isDark
                      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-500"
                      : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                  }`}
                />

                {errors.name && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("form.phone")}
                </label>

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t("form.phonePlaceholder")}
                  className={`w-full rounded-2xl border px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500/20 ${
                    isDark
                      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-500"
                      : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                  }`}
                />

                {errors.phone && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("form.job")}
                </label>

                <select
                  name="job"
                  value={form.job}
                  onChange={handleChange}
                  className={`w-full rounded-2xl border px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500/20 ${
                    isDark
                      ? "border-white/10 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <option value="">
                    {t("jobs.placeholder")}
                  </option>

                  <option value="Frontend Developer">
                    {t("jobs.frontend")}
                  </option>

                  <option value="Backend Developer">
                    {t("jobs.backend")}
                  </option>

                  <option value="Full Stack Developer">
                    {t("jobs.fullstack")}
                  </option>

                  <option value="UI/UX Designer">
                    {t("jobs.uiux")}
                  </option>

                  <option value="Software Engineer">
                    {t("jobs.software")}
                  </option>
                </select>

                {errors.job && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.job}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("form.cv")}
                </label>

                <label
                  htmlFor="cv"
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                    isDark
                      ? "border-white/10 bg-white/[0.03] hover:border-blue-500/50 hover:bg-blue-500/5"
                      : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50"
                  }`}
                >
                  <Upload
                    size={30}
                    className="mb-3 text-blue-500"
                  />

                  <span className="text-sm font-semibold">
                    {form.cv
                      ? form.cv.name
                      : t("form.cvPlaceholder")}
                  </span>

                  <span
                    className={`mt-2 text-xs ${
                      isDark
                        ? "text-slate-400"
                        : "text-slate-500"
                    }`}
                  >
                    PDF — Max 5MB
                  </span>

                  <input
                    id="cv"
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFile}
                    className="hidden"
                  />
                </label>

                {errors.cv && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.cv}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={20}
                      className="animate-spin"
                    />
                    {t("form.submitting")}
                  </>
                ) : (
                  <>
                    <Send size={19} />
                    {t("form.submit")}
                  </>
                )}
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}