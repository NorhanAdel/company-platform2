"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RefObject } from "react";

type Branch = {
  _id?: string;
  name: string;
  about: string;
  mainImage: string;
  mainAudio?: string;
  images?: string[];
};

type BranchDetailsProps = {
  branch: Branch;
  sectionRef: RefObject<HTMLElement | null>;
  theme?: string;
};

export function BranchDetails({
  branch,
  sectionRef,
  theme,
}: BranchDetailsProps) {
  const isDark = theme === "dark";

  return (
    <section ref={sectionRef} className="space-y-16 sm:space-y-20 md:space-y-24">
      <div className="space-y-8 sm:space-y-10 md:space-y-14">
        <motion.div
          className="relative w-full h-[260px] sm:h-[340px] md:h-[420px] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={branch.mainImage}
            alt={branch.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          <h2 className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 text-white text-xl sm:text-2xl md:text-3xl font-bold">
            {branch.name}
          </h2>
        </motion.div>

        {branch.mainAudio && (
          <audio
            controls
            className={`w-full rounded-xl ${
              isDark ? "bg-white" : "bg-gray-800"
            }`}
          >
            <source src={branch.mainAudio} type="audio/mpeg" />
            المتصفح لا يدعم تشغيل الصوت.
          </audio>
        )}

        <p
          className={`text-base sm:text-lg leading-relaxed text-right ${
            isDark ? "text-gray-700" : "text-gray-300"
          }`}
        >
          {branch.about}
        </p>
      </div>
    </section>
  );
}