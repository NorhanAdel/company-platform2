"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Newspaper,
  Building2,
  FileText,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

type AdminLayoutProps = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/admin", label: "لوحة التحكم", icon: LayoutDashboard },
    { href: "/admin/Allnew", label: "الأخبار", icon: Newspaper },
    { href: "/admin/branch", label: "الفروع", icon: Building2 },
    { href: "/admin/Applications", label: "طلبات التقديم", icon: FileText },
    { href: "/admin/reports", label: "إدارة التقارير", icon: FileText },
  ];

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-100 pt-20 mt-10">
      <div className="flex min-h-[calc(100vh-80px)]">
        <motion.aside
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm md:flex"
        >
          <div className="border-b border-slate-100 px-6 py-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <ShieldCheck size={23} />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Admin Panel
                </h2>
                <p className="text-xs text-slate-400">
                  Management System
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 py-7">
            <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Main Menu
            </p>

            <div className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <motion.div
                    key={item.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                  >
                    <Link
                      href={item.href}
                      className={`group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all ${
                            isActive
                              ? "bg-blue-100 text-blue-600"
                              : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600"
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        {item.label}
                      </span>

                      <ChevronRight
                        size={16}
                        className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </nav>

          <div className="border-t border-slate-100 p-5">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  A
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-800">
                    Administrator
                  </p>
                  <p className="text-xs text-slate-400">
                    Control Panel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>

        <div className="fixed left-0 right-0 top-20 z-40 border-b border-slate-200 bg-white md:hidden">
          <div className="flex gap-2 overflow-x-auto px-4 py-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/admin" &&
                  pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <main className="min-w-0 flex-1 p-5 pt-20 md:p-8 md:pt-8 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-[1600px]"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}