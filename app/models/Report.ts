import mongoose, { Schema } from "mongoose";

const ReportSchema = new Schema(
  {
    title: {
      ar: { type: String, required: true },
      en: { type: String, required: true },
      fr: { type: String, required: true },
      ru: { type: String, required: true },
      zh: { type: String, required: true },
    },
    description: {
      ar: { type: String, required: true },
      en: { type: String, required: true },
      fr: { type: String, required: true },
      ru: { type: String, required: true },
      zh: { type: String, required: true },
    },
    images: {
      type: [String],
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Report =
  mongoose.models.Report || mongoose.model("Report", ReportSchema);

export default Report;