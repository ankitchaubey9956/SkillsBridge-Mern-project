import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    title: { type: String, required: true },
    description: { type: String },
    budget: { type: Number },
    category: { type: String },
    requiredskills: { type: [String] },
    status: {
      type: String,
      enum: ["pending", " in-orogress", " completed"],
      default: "pending",
    },
    deadline: { type: String },
  },
  { timestamps: true },
);
const projectModel = mongoose.model("projects", projectSchema);
export default projectModel;
