"use client";

import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  User,
  AtSign,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import Hero from "../_components/Hero";
import { useTheme } from "../context/ThemeContext";
import type { ChangeEvent, FormEvent } from "react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Contact() {
  const t = useTranslations("contactPage");
  const { theme } = useTheme();
  const isDark = theme !== "dark";

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div
      className={`${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-gray-50 text-gray-900"
      } transition-colors duration-500`}
    >
      <Hero
        title={t("heroTitle")}
        currentPage={t("heroTitle")}
      />

      {/* Cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Phone,
              title: t("cards.call"),
              text: "+966112320242",
            },
            {
              icon: Mail,
              title: t("cards.email"),
              text: "info@alzahri.com",
            },
            {
              icon: MapPin,
              title: t("cards.visit"),
              text: t("cards.address"),
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
              }}
              className="rounded-2xl shadow-xl p-8 text-center bg-white dark:bg-gray-700"
            >
              <item.icon className="mx-auto mb-4 text-blue-600" />

              <h3 className="text-xl font-bold mb-2">
                {item.title}
              </h3>

              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[450px] relative">
        <iframe
          className="w-full h-full grayscale hover:grayscale-0 transition"
          src="https://www.google.com/maps?q=Riyadh&output=embed"
          loading="lazy"
        />
      </section>

      {/* Form */}
      <section className="py-28">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-4">
              {t("sectionTitle")}
            </h2>

            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl shadow-2xl p-10 space-y-7 bg-gray-50 dark:bg-gray-900"
          >
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder={t("form.namePlaceholder")}
              required
              className="w-full p-4 rounded-xl border"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("form.emailPlaceholder")}
              required
              className="w-full p-4 rounded-xl border"
            />

            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder={t("form.subjectPlaceholder")}
              className="w-full p-4 rounded-xl border"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder={t("form.messagePlaceholder")}
              required
              className="w-full p-4 rounded-xl border"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold"
            >
              {t("form.submit")}
            </button>
          </form>

          {success && (
            <div className="mt-8 bg-green-100 text-green-700 p-6 rounded-xl text-center">
              {t("success")}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}