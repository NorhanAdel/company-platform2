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

type BranchSelectorProps = {
  branches: Branch[];
  onSelect: (branch: Branch) => void;
  activeId: string;
  theme?: "light" | "dark";
};
export function BranchSelector({
  branches,
  onSelect,
  activeId,
  theme = "light",
}: BranchSelectorProps) {
  const isDark = theme === "dark";

  const bgMain = isDark
    ? "bg-gray-50 border-gray-200"
    : "bg-gray-800 border-gray-700";

  const titleColor = isDark
    ? "text-gray-900"
    : "text-white";

  const cardInactive = isDark
    ? "bg-white border-gray-200 text-gray-800 hover:bg-gray-100 hover:border-blue-300"
    : "bg-gray-700 border-gray-600 text-gray-200 hover:bg-gray-600 hover:border-blue-400";

  const arrowInactive = isDark
    ? "text-blue-600"
    : "text-blue-400";

  return (
    <div
      className={`
        ${bgMain}
        rounded-3xl
        border
        p-5 sm:p-6
        shadow-sm
        transition-all duration-300
      `}
    >
      <div className="flex items-center justify-between mb-6">
        <h3
          className={`
            text-xl sm:text-2xl
            font-bold
            ${titleColor}
          `}
        >
          فروعنا
        </h3>

        <span
          className={`
            w-9 h-1
            rounded-full
            ${isDark ? "bg-blue-600" : "bg-blue-400"}
          `}
        />
      </div>

      <div className="space-y-3">
        {branches.map((branch) => {
          const isActive = activeId === branch._id;

          return (
            <div
              key={branch._id}
              onClick={() => onSelect(branch)}
              className={`
                group
                flex items-center justify-between
                gap-4
                cursor-pointer
                px-4 sm:px-5
                py-4
                rounded-2xl
                border
                transition-all
                duration-300
                select-none
                ${
                  isActive
                    ? `
                      bg-blue-600
                      border-blue-600
                      text-white
                      shadow-md
                      shadow-blue-600/20
                      scale-[1.01]
                    `
                    : cardInactive
                }
              `}
            >
              <span
                className="
                  font-semibold
                  text-sm sm:text-base
                  leading-6
                  text-right
                  transition-colors
                  duration-300
                "
              >
                {branch.name}
              </span>

              <span
                className={`
                  flex-shrink-0
                  flex items-center justify-center
                  w-9 h-9
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "bg-white/15 text-white"
                      : `${arrowInactive} ${
                          isDark ? "bg-blue-50" : "bg-gray-800"
                        }`
                  }
                  group-hover:translate-x-[-3px]
                `}
              >
                ←
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}