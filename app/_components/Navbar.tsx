"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Moon,
  Sun,
  Globe,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import TopBar from "./TopBar";
import { useTranslations } from "next-intl";

type NavbarProps = {
  lang: string;
  changeLang: (lang: string) => void;
};

type Branch = {
  _id: string;
  name: string;
};

type NavLink = {
  name: string;
  path?: string;
  dropdown?: {
    name: string;
    path: string;
  }[];
};

export default function Navbar({
  lang,
  changeLang,
}: NavbarProps) {
  const t = useTranslations();
  const { theme, toggleTheme } = useTheme();

  const [openLang, setOpenLang] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openBranches, setOpenBranches] = useState(false);
  const [openMedia, setOpenMedia] = useState(false);
  const [branches, setBranches] = useState<Branch[]>([]);

  const isDark = theme === "dark";

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await fetch("/api/branches");

        if (!response.ok) {
          throw new Error("Failed to fetch branches");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setBranches(result.data);
        }
      } catch (error) {
        console.error("Error fetching navbar branches:", error);
      }
    };

    fetchBranches();
  }, []);

  const branchDropdown = branches.map((branch) => ({
    name: branch.name,
    path: `/branche?branch=${branch._id}`,
  }));

  const navLinks: NavLink[] = [
    {
      name: t("nav.home"),
      path: "/",
    },
    {
      name: t("nav.aboutGroup"),
      path: "/about",
    },
    {
      name: t("nav.aboutChairman"),
      path: "/chairman",
    },
    {
      name: t("nav.branches"),
      dropdown: branchDropdown,
    },
    {
      name: t("nav.mediaCenter"),
      dropdown: [
        {
          name: t("media.news"),
          path: "/news",
        },
        {
          name: t("media.reports"),
          path: "/report",
        },
      ],
    },
    {
      name: t("nav.careers"),
      path: "/careers",
    },
    {
      name: t("nav.contact"),
      path: "/contact",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 backdrop-blur-md ${
        isDark
          ? "bg-white/95 border-b border-gray-200 text-gray-900"
          : "bg-slate-950/95 border-b border-slate-800 text-white"
      }`}
    >
      <TopBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center gap-4">
        <Link
          href="/"
          className={`text-xl sm:text-2xl font-extrabold transition-colors duration-300 ${
            isDark ? "text-gray-900" : "text-white"
          }`}
        >
          {t("nav.logo")}{" "}
          <span className="text-[#F68048]">
            {t("nav.logoHighlight")}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 mx-2">
          {navLinks.map((item, index) => (
            <div key={`${item.name}-${index}`} className="relative group">
              {item.dropdown ? (
                <>
                  <button
                    className={`flex items-center gap-1 font-medium transition-colors duration-300 ${
                      isDark
                        ? "text-gray-700 hover:text-gray-950"
                        : "text-gray-200 hover:text-white"
                    }`}
                  >
                    {item.name}
                    <ChevronDown size={16} />
                  </button>

                  <div
                    className={`absolute top-full right-0 mt-4 w-[420px] max-w-[90vw] rounded-2xl shadow-2xl border overflow-hidden opacity-0 invisible scale-95 group-hover:opacity-100 group-hover:visible group-hover:scale-100 transition-all duration-300 ${
                      isDark
                        ? "border-gray-200 bg-white"
                        : "border-slate-700 bg-slate-900"
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-1 p-4 max-h-[420px] overflow-y-auto">
                      {item.dropdown.length > 0 ? (
                        item.dropdown.map((sub, subIndex) => (
                          <Link
                            key={`${sub.path}-${subIndex}`}
                            href={sub.path}
                            className={`px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                              isDark
                                ? "text-gray-700 hover:bg-gray-100 hover:text-gray-950"
                                : "text-gray-200 hover:bg-slate-800 hover:text-white"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))
                      ) : (
                        <span
                          className={`px-4 py-3 text-sm ${
                            isDark ? "text-gray-500" : "text-gray-400"
                          }`}
                        >
                          جاري تحميل الفروع...
                        </span>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={item.path || "#"}
                  className={`font-medium transition-colors duration-300 ${
                    isDark
                      ? "text-gray-700 hover:text-gray-950"
                      : "text-gray-200 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            <button
              onClick={() => setOpenLang(!openLang)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
                isDark
                  ? "border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
                  : "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <Globe size={18} />
              {lang}

              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  openLang ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openLang && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: 15,
                    scale: 0.95,
                  }}
                  transition={{ duration: 0.2 }}
                  className={`absolute right-0 mt-3 w-44 rounded-2xl overflow-hidden shadow-2xl border ${
                    isDark
                      ? "border-gray-200 bg-white"
                      : "border-slate-700 bg-slate-900"
                  }`}
                >
                  {[
                    { value: "ar", label: "🇸🇦 Arabic" },
                    { value: "en", label: "🇺🇸 English" },
                    { value: "fr", label: "🇫🇷 French" },
                    { value: "ru", label: "🇷🇺 Russian" },
                    { value: "zh", label: "🇨🇳 Chinese" },
                  ].map((language) => (
                    <button
                      key={language.value}
                      onClick={() => {
                        changeLang(language.value);
                        setOpenLang(false);
                      }}
                      className={`w-full px-4 py-3 text-right transition-colors duration-200 ${
                        isDark
                          ? "text-gray-700 hover:bg-gray-100"
                          : "text-gray-200 hover:bg-slate-800"
                      }`}
                    >
                      {language.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-11 h-11 flex items-center justify-center rounded-full border transition-all duration-300 ${
              isDark
                ? "bg-gray-100 border-gray-200 text-gray-800 hover:bg-gray-200"
                : "bg-slate-800 border-slate-700 text-yellow-300 hover:bg-slate-700"
            }`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
            className={`lg:hidden w-11 h-11 flex items-center justify-center rounded-full border transition-all duration-300 ${
              isDark
                ? "bg-gray-100 border-gray-200 text-gray-900 hover:bg-gray-200"
                : "bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            }`}
          >
            {mobileMenu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.3 }}
            className={`lg:hidden border-t ${
              isDark
                ? "bg-white border-gray-200"
                : "bg-slate-950 border-slate-800"
            }`}
          >
            <div className="px-6 pb-6 pt-4 flex flex-col gap-4">
              {navLinks.map((item, index) => (
                <div key={`${item.name}-${index}`}>
                  {!item.dropdown ? (
                    <Link
                      href={item.path || "#"}
                      onClick={() => setMobileMenu(false)}
                      className={`block font-medium transition-colors duration-200 ${
                        isDark
                          ? "text-gray-700 hover:text-gray-950"
                          : "text-gray-200 hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <>
                      <button
                        onClick={() =>
                          item.name === t("nav.branches")
                            ? setOpenBranches(!openBranches)
                            : setOpenMedia(!openMedia)
                        }
                        className={`flex justify-between items-center w-full font-medium transition-colors duration-200 ${
                          isDark
                            ? "text-gray-700 hover:text-gray-950"
                            : "text-gray-200 hover:text-white"
                        }`}
                      >
                        {item.name}

                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-300 ${
                            item.name === t("nav.branches")
                              ? openBranches
                                ? "rotate-180"
                                : ""
                              : openMedia
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>

                      <div className="mt-3 flex flex-col gap-2 pr-4">
                        {(item.name === t("nav.branches")
                          ? openBranches
                            ? item.dropdown
                            : []
                          : openMedia
                          ? item.dropdown
                          : []
                        )?.map((sub, subIndex) => (
                          <Link
                            key={`${sub.path}-${subIndex}`}
                            href={sub.path}
                            onClick={() => setMobileMenu(false)}
                            className={`text-sm py-1 transition-colors duration-200 ${
                              isDark
                                ? "text-gray-600 hover:text-gray-950"
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}