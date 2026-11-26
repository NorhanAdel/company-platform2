import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    jobTitle: String,
    cvUrl: String,

 
    cvText: String,
  },
  { timestamps: true }
);

 
applicationSchema.index({ cvText: "text" });

export default mongoose.models.Application ||
  mongoose.model("Application", applicationSchema);