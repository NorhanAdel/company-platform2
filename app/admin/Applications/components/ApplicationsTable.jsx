"use client";

import { useState } from "react";
import {
  Eye,
  X,
  Phone,
  Mail,
  BriefcaseBusiness,
  CalendarDays,
  FileText,
  User,
  CheckCircle2,
  Clock3,
  XCircle,
  GraduationCap,
  Languages,
  Code2,
  Building2,
  FolderKanban,
  Award,
  Loader2,
} from "lucide-react";

export default function ApplicationsTable({ data = [] }) {
  const [applications, setApplications] = useState(data);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const getStatusStyle = (status) => {
    if (status === "accepted") {
      return "bg-emerald-50 text-emerald-600";
    }

    if (status === "rejected") {
      return "bg-red-50 text-red-600";
    }

    return "bg-amber-50 text-amber-600";
  };

  const getStatusIcon = (status) => {
    if (status === "accepted") {
      return <CheckCircle2 size={15} />;
    }

    if (status === "rejected") {
      return <XCircle size={15} />;
    }

    return <Clock3 size={15} />;
  };

  const updateStatus = async (id, status) => {
    if (!id) return;

    if (status === "rejected") {
      const confirmed = window.confirm(
        "Are you sure you want to reject this application?"
      );

      if (!confirmed) {
        return;
      }
    }

    try {
      setUpdatingStatus(true);

      const response = await fetch("/api/applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          status,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to update application status");
      }

      setApplications((prev) =>
        prev.map((application) =>
          application.id === id
            ? {
                ...application,
                status,
              }
            : application
        )
      );

      setSelectedApplication((prev) =>
        prev && prev.id === id
          ? {
              ...prev,
              status,
            }
          : prev
      );
    } catch (error) {
      console.error("UPDATE APPLICATION STATUS ERROR:", error);

      window.alert("Failed to update application status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (!data.length) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <FileText size={30} />
        </div>

        <h3 className="text-xl font-bold text-slate-800">
          No Applications Found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Applications submitted from the Careers page will appear here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-bold text-slate-800">Applications</h2>

          <p className="mt-1 text-sm text-slate-500">
            {applications.length} applicant
            {applications.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Applicant
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Job
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Status
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Applied
                </th>

                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Details
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {applications.map((application) => (
                <tr
                  key={application.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                        {(application.name || "A").charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="font-bold text-slate-800">
                          {application.name || "Unknown"}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {application.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span className="text-sm text-slate-600">
                      {application.phone || "-"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
                      {application.jobTitle || "-"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {getStatusIcon(application.status)}

                      {application.status || "pending"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <span className="text-sm text-slate-500">
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString()
                        : "-"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <button
                      type="button"
                      onClick={() => setSelectedApplication(application)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
                    >
                      <Eye size={16} />
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedApplication && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Applicant Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Complete applicant information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[calc(92vh-90px)] overflow-y-auto p-6">
              <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl font-bold">
                      {(selectedApplication.name || "A")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold">
                        {selectedApplication.name || "Unknown"}
                      </h3>

                      <p className="mt-1 text-blue-100">
                        {selectedApplication.jobTitle || "No position"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold capitalize ${
                        selectedApplication.status === "accepted"
                          ? "bg-emerald-500 text-white"
                          : selectedApplication.status === "rejected"
                          ? "bg-red-500 text-white"
                          : "bg-white text-blue-600"
                      }`}
                    >
                      {getStatusIcon(selectedApplication.status)}

                      {selectedApplication.status || "pending"}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        updateStatus(selectedApplication.id, "accepted")
                      }
                      disabled={updatingStatus}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {updatingStatus ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <CheckCircle2 size={16} />
                      )}
                      Accept
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateStatus(selectedApplication.id, "rejected")
                      }
                      disabled={updatingStatus}
                      className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {updatingStatus ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <XCircle size={16} />
                      )}
                      Reject
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <InfoCard
                  icon={<Phone size={19} />}
                  title="Phone"
                  value={selectedApplication.phone || "-"}
                />

                <InfoCard
                  icon={<Mail size={19} />}
                  title="Email"
                  value={selectedApplication.email || "-"}
                />

                <InfoCard
                  icon={<BriefcaseBusiness size={19} />}
                  title="Position"
                  value={selectedApplication.jobTitle || "-"}
                />

                <InfoCard
                  icon={<CalendarDays size={19} />}
                  title="Applied"
                  value={
                    selectedApplication.createdAt
                      ? new Date(
                          selectedApplication.createdAt
                        ).toLocaleDateString()
                      : "-"
                  }
                />
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <DetailSection icon={<Code2 size={20} />} title="Skills">
                  {selectedApplication.skills?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedApplication.skills.map((skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <EmptyText />
                  )}
                </DetailSection>

                <DetailSection
                  icon={<BriefcaseBusiness size={20} />}
                  title="Experience"
                >
                  {selectedApplication.experience > 0 ? (
                    <p className="text-lg font-bold text-slate-800">
                      {selectedApplication.experience} years
                    </p>
                  ) : (
                    <EmptyText />
                  )}
                </DetailSection>

                <DetailSection
                  icon={<GraduationCap size={20} />}
                  title="Education"
                >
                  {selectedApplication.education?.length ? (
                    <div className="space-y-3">
                      {selectedApplication.education.map((item, index) => (
                        <div
                          key={index}
                          className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyText />
                  )}
                </DetailSection>

                <DetailSection icon={<Languages size={20} />} title="Languages">
                  {selectedApplication.languages?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedApplication.languages.map((language, index) => (
                        <span
                          key={index}
                          className="rounded-xl bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-600"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <EmptyText />
                  )}
                </DetailSection>
              </div>

              <DetailSection
                icon={<User size={20} />}
                title="Professional Summary"
                className="mt-6"
              >
                {selectedApplication.summary ? (
                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                    {selectedApplication.summary}
                  </p>
                ) : (
                  <EmptyText />
                )}
              </DetailSection>

              <DetailSection
                icon={<Building2 size={20} />}
                title="Work Experience"
                className="mt-6"
              >
                {selectedApplication.workExperience?.length ? (
                  <div className="space-y-3">
                    {selectedApplication.workExperience.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyText />
                )}
              </DetailSection>

              <DetailSection
                icon={<FolderKanban size={20} />}
                title="Projects"
                className="mt-6"
              >
                {selectedApplication.projects?.length ? (
                  <div className="space-y-3">
                    {selectedApplication.projects.map((project, index) => (
                      <div
                        key={index}
                        className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700"
                      >
                        {project}
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyText />
                )}
              </DetailSection>

              <DetailSection
                icon={<Award size={20} />}
                title="Certifications"
                className="mt-6"
              >
                {selectedApplication.certifications?.length ? (
                  <div className="space-y-3">
                    {selectedApplication.certifications.map(
                      (certificate, index) => (
                        <div
                          key={index}
                          className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700"
                        >
                          {certificate}
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <EmptyText />
                )}
              </DetailSection>

              <DetailSection
                icon={<FileText size={20} />}
                title="Full CV"
                className="mt-6"
              >
                {selectedApplication.cvText ? (
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                      {selectedApplication.cvText}
                    </p>
                  </div>
                ) : (
                  <EmptyText />
                )}
              </DetailSection>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    updateStatus(selectedApplication.id, "rejected")
                  }
                  disabled={updatingStatus}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updatingStatus ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <XCircle size={17} />
                  )}
                  Reject Application
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateStatus(selectedApplication.id, "accepted")
                  }
                  disabled={updatingStatus}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updatingStatus ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}
                  Accept Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-blue-600">
        {icon}

        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {title}
        </span>
      </div>

      <p className="break-words text-sm font-bold text-slate-800">{value}</p>
    </div>
  );
}

function DetailSection({ icon, title, children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="text-blue-600">{icon}</span>

        <h3 className="font-bold text-slate-800">{title}</h3>
      </div>

      {children}
    </div>
  );
}

function EmptyText() {
  return <p className="text-sm text-slate-400">Not available in CV</p>;
}
