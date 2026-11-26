"use client";

import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

type BranchIdentitySectionProps = {
  title: string;
  items: string[];
};

export default function BranchIdentitySection({
  title,
  items,
}: BranchIdentitySectionProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!items || items.length === 0) {
    return null;
  }

  const formattedItems = items.flatMap((item) =>
    item
      .split("،")
      .flatMap((part) => part.split("."))
      .map((text) => text.trim())
      .filter(Boolean)
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <h3
        className={`relative inline-block text-2xl sm:text-3xl font-bold pb-3 mb-7 ${
          isDark ? "text-slate-900" : "text-white"
        }`}
      >
        {title}

        <span
          className={`absolute bottom-0 right-0 h-[3px] w-16 rounded-full ${
            isDark ? "bg-blue-600" : "bg-blue-400"
          }`}
        />
      </h3>

      <div className="flex flex-col gap-5">
        {formattedItems.map((item, index) => (
          <motion.div
            key={`${item}-${index}`}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            className="flex items-start gap-4"
          >
            <span
              className={`relative mt-2 flex-shrink-0 w-3 h-3 rounded-full ${
                isDark ? "bg-blue-600" : "bg-blue-400"
              }`}
            />

            <p
              className={`text-base sm:text-lg leading-8 ${
                isDark ? "text-slate-700" : "text-slate-200"
              }`}
            >
              {item}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}