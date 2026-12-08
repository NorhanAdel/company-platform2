
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import Hero from "../_components/Hero";
import { BranchDetails } from "../_components/BranchDetails";
import { BranchSelector } from "../_components/BranchSelector";
import BranchIdentitySection from "../_components/BranchIdentitySection";
import BranchSideCard from "../_components/BranchSideCard";
import BranchGallerySlider from "../_components/BranchGallerySlider";
import BranchFeaturesSection from "../_components/BranchFeaturesSection";
import StepsSection from "../_components/StepsSection";

import { useTheme } from "../context/ThemeContext";

type Branch = {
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
};

export default function BranchesPage() {
  const searchParams = useSearchParams();
  const branchParam = searchParams.get("branch");

  const [branches, setBranches] = useState<Branch[]>([]);
  const [activeBranch, setActiveBranch] = useState<Branch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const detailsRef = useRef<HTMLElement>(null);

  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    let isMounted = true;

    const fetchBranches = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/branches", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch branches"
          );
        }

        if (!isMounted) return;

        if (Array.isArray(result.data)) {
          const data: Branch[] = result.data;

          setBranches(data);

          if (data.length > 0) {
            const foundBranch = branchParam
              ? data.find(
                  (branch) =>
                    branch._id === branchParam ||
                    branch.name === branchParam
                )
              : null;

            setActiveBranch(foundBranch || data[0]);
          } else {
            setActiveBranch(null);
          }
        }
      } catch (error) {
        console.error("Error fetching branches:", error);

        if (isMounted) {
          setError("حدث خطأ أثناء تحميل الفروع");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBranches();

    return () => {
      isMounted = false;
    };
  }, [branchParam]);

  // عكس ألوان الوضعين
  const bgMain = isDark ? "bg-gray-50" : "bg-gray-900";
  const bgSecondary = isDark ? "bg-white" : "bg-gray-800";

  const textMain = isDark ? "text-gray-900" : "text-white";
  const textSecondary = isDark ? "text-gray-600" : "text-gray-300";

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${bgMain} ${textMain}`}
      >
        <div className="flex flex-col items-center gap-5">
          <div className="w-12 h-12 border-4 border-[#F68048] border-t-transparent rounded-full animate-spin" />

          <p className="text-lg font-semibold">
            جاري تحميل الفروع...
          </p>
        </div>
      </div>
    );
  }

  if (error || !activeBranch) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center gap-5 ${bgMain} ${textMain}`}
      >
        <p className="text-lg font-semibold">
          {error || "لا توجد فروع متاحة حالياً"}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="bg-[#F68048] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#e66d36] transition"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <>
      <Hero
        title={activeBranch.name}
        currentPage={activeBranch.name}
      />

      <main
        className={`w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-12 sm:py-16 md:py-20 space-y-16 sm:space-y-20 md:space-y-28 ${textMain} ${bgMain} transition-colors duration-500`}
      >
        {/* Branch Details and Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-2">
            <BranchDetails
              branch={activeBranch}
              sectionRef={detailsRef}
              theme={theme}
            />
          </div>

          <div className="lg:col-span-1">
            <BranchSelector
              branches={branches}
              activeId={activeBranch._id}
              onSelect={setActiveBranch}
              theme={theme}
            />
          </div>
        </div>

        {/* Vision, Mission and Goals */}
        <div
          className={`${bgSecondary} rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 transition-colors duration-500`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-3 space-y-14 sm:space-y-16 md:space-y-20">
              <BranchIdentitySection
                title="رؤيتنا"
                items={activeBranch.vision || []}
              />

              <BranchIdentitySection
                title="رسالتنا"
                items={activeBranch.mission || []}
              />

              <BranchIdentitySection
                title="أهدافنا"
                items={activeBranch.goals || []}
              />
            </div>

            <div className="lg:col-span-2">
              <BranchSideCard theme={theme} />
            </div>
          </div>
        </div>

        {/* Branch Gallery */}
        {activeBranch.images?.length > 0 && (
          <BranchGallerySlider
            images={activeBranch.images}
            theme={theme}
          />
        )}

        {/* Branch Videos */}
        {activeBranch.videos?.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto my-12 sm:my-16 md:my-20">
            {activeBranch.videos.map((video, index) => (
              <motion.video
                key={`${video}-${index}`}
                src={video}
                controls
                preload="metadata"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl w-full h-[220px] sm:h-[250px] md:h-[300px] object-cover shadow-lg"
              />
            ))}
          </div>
        )}

        {/* Branch Features */}
        <BranchFeaturesSection />

        {/* Steps Section */}
        <StepsSection />
      </main>
    </>
  );
}
