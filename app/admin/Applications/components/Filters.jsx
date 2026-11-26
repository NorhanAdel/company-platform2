"use client";

import { useState } from "react";

export default function Filters({ onFilter }) {
  const [job, setJob] = useState("");
  const [skill, setSkill] = useState("");
  const [exp, setExp] = useState("");

  const handleFilter = () => {
    onFilter({
      job: job.trim(),
      skill: skill.trim(),
      exp,
    });
  };

  const handleReset = () => {
    setJob("");
    setSkill("");
    setExp("");

    onFilter({
      job: "",
      skill: "",
      exp: "",
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <input
          value={job}
          placeholder="Job Title"
          onChange={(e) => setJob(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <input
          value={skill}
          placeholder="Skill"
          onChange={(e) => setSkill(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <input
          type="number"
          min="0"
          value={exp}
          placeholder="Min Experience"
          onChange={(e) => setExp(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleFilter}
            className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Apply
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
