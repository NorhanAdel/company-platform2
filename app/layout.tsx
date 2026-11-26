"use client";

import { ReactNode, useEffect, useState } from "react";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const locales = ["ar", "en", "fr", "ru", "zh"];

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [locale, setLocale] = useState("ar");
  const [messages, setMessages] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    const lang = localStorage.getItem("lang") || "ar";

    const selectedLang = locales.includes(lang) ? lang : "ar";

    setLocale(selectedLang);

    import(`../messages/${selectedLang}.json`)
      .then((msg) => {
        setMessages(msg.default);
      })
      .catch((error) => {
        console.error("Failed to load translation:", error);

        import("../messages/ar.json").then((msg) => {
          setLocale("ar");
          setMessages(msg.default);
        });
      });
  }, []);

  const changeLang = (lang: string) => {
    if (!locales.includes(lang)) {
      return;
    }

    setLocale(lang);
    localStorage.setItem("lang", lang);

    import(`../messages/${lang}.json`)
      .then((msg) => {
        setMessages(msg.default);
      })
      .catch((error) => {
        console.error("Failed to change language:", error);
      });
  };

  if (!messages) {
    return (
      <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        <head>
          <title>مجموعة الظاهري</title>
          <meta
            name="description"
            content="موقع مجموعة الظاهري الرسمي"
          />
        </head>

        <body
          className={`${cairo.className} transition-colors duration-500`}
        />
      </html>
    );
  }

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <title>مجموعة الظاهري</title>
        <meta
          name="description"
          content="موقع مجموعة الظاهري الرسمي"
        />
      </head>

      <body
        className={`${cairo.className} transition-colors duration-500`}
      >
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <ThemeProvider>
            <Navbar
              lang={locale}
              changeLang={changeLang}
            />

            {children}

            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}