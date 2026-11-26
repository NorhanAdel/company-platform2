 
"use client";

import { useState } from "react";

type Application = {
  _id?: string;
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  job?: string;
  jobTitle?: string;
  status?: string;
  appliedAt?: string;
  createdAt?: string;
  skills?: string[];
  experience?: string | number;
  cvUrl?: string;
  cv?: string;
  extractedText?: string;
  [key: string]: unknown;
};

type ApplicationsTableProps = {
  data: Application[];
};

export default function ApplicationsTable({
  data,
}: ApplicationsTableProps) {
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const updateStatus = async (
    application: Application,
    status: "accepted" | "rejected"
  ) => {
    const id = application._id || application.id;

    if (!id) {
      setActionError("Application ID is missing.");
      return;
    }

    try {
      setUpdatingId(id);
      setActionError("");

      const response = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.error || "Failed to update application.");
      }

      setSelectedApplication((current) =>
        current && (current._id === id || current.id === id)
          ? { ...current, status }
          : current
      );

      window.location.reload();
    } catch (error: unknown) {
      setActionError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status?: string) => {
    switch (status?.toLowerCase()) {
      case "accepted":
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString();
  };

  return (
    <div className="space-y-4">
      {actionError && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Candidate
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Job
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Phone
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Applied Date
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Status
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {data.map((application, index) => {
              const id =
                application._id || application.id || String(index);

              const name = application.name || "Unknown Candidate";

              return (
                <tr
                  key={id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedApplication(application)
                      }
                      className="text-left"
                    >
                      <p className="font-semibold text-slate-800 hover:text-blue-600">
                        {name}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {application.email || "No email"}
                      </p>
                    </button>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-700">
                    {application.job ||
                      application.jobTitle ||
                      "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {application.phone || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {formatDate(
                      application.appliedAt || application.createdAt
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {application.status || "Pending"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(application, "accepted")
                        }
                        disabled={updatingId === id}
                        className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                      >
                        Accept
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(application, "rejected")
                        }
                        disabled={updatingId === id}
                        className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {data.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedApplication.name || "Candidate Details"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedApplication.job ||
                    selectedApplication.jobTitle ||
                    "Job not specified"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Detail
                label="Email"
                value={selectedApplication.email}
              />

              <Detail
                label="Phone"
                value={selectedApplication.phone}
              />

              <Detail
                label="Status"
                value={selectedApplication.status || "Pending"}
              />

              <Detail
                label="Applied Date"
                value={formatDate(
                  selectedApplication.appliedAt ||
                    selectedApplication.createdAt
                )}
              />

              <Detail
                label="Experience"
                value={selectedApplication.experience}
              />

              <Detail
                label="Skills"
                value={
                  Array.isArray(selectedApplication.skills)
                    ? selectedApplication.skills.join(", ")
                    : selectedApplication.skills
                }
              />
            </div>

            {(selectedApplication.cvUrl ||
              selectedApplication.cv) && (
              <a
                href={
                  selectedApplication.cvUrl ||
                  selectedApplication.cv
                }
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                View CV
              </a>
            )}

            {selectedApplication.extractedText && (
              <div className="mt-6">
                <h3 className="mb-2 font-semibold text-slate-800">
                  Extracted CV Text
                </h3>

                <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                  {selectedApplication.extractedText}
                </pre>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  updateStatus(selectedApplication, "accepted")
                }
                disabled={
                  updatingId !== null
                }
                className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
              >
                Accept Application
              </button>

              <button
                type="button"
                onClick={() =>
                  updateStatus(selectedApplication, "rejected")
                }
                disabled={
                  updatingId !== null
                }
                className="rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >
                Reject Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: unknown;
}) {
  const displayValue =
    value === null || value === undefined || value === ""
      ? "Not available"
      : typeof value === "string" || typeof value === "number"
        ? String(value)
        : Array.isArray(value)
          ? value.join(", ")
          : "Not available";

  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-semibold text-slate-800">
        {displayValue}
      </p>
    </div>
  );
}
