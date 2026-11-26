import mongoose from "mongoose";

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  jobTitle: { type: String, required: true },
  skills: { type: [String], default: [] },
  experienceYears: { type: Number, required: true },
  description: { type: String, default: "" },
  cvUrl: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Candidate || mongoose.model("Candidate", CandidateSchema);