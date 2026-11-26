"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Newspaper, Building2, Briefcase } from "lucide-react";

export default function AdminDashboard() {
  const cards = [
    {
      title: "إدارة الفروع",
      icon: Building2,
      link: "/admin/branch",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      title: "إدارة الأخبار",
      icon: Newspaper,
      link: "/admin/news",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      title: "إدارة الوظائف",
      icon: Briefcase,
      link: "/admin/jobs",
      gradient: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-6">
      <motion.div
        className="grid md:grid-cols-3 gap-10 w-full max-w-6xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <Link href={card.link}>
                <div
                  className="relative p-[2px] rounded-3xl bg-gradient-to-r hover:animate-pulse transition duration-500"
                  style={{
                    backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                  }}
                >
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${card.gradient} blur-lg opacity-30 group-hover:opacity-60 transition`}
                  ></div>

                  <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 flex flex-col items-center text-white text-center shadow-2xl">
                    <div
                      className={`mb-6 p-5 rounded-full bg-gradient-to-r ${card.gradient} shadow-lg`}
                    >
                      <Icon size={36} />
                    </div>

                    <h2 className="text-2xl font-bold mb-2">{card.title}</h2>

                    <span className="text-sm opacity-80">اضغط للدخول →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
