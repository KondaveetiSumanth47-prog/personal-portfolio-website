import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    technologies: {
      type: [String],
      default: []
    },
    featured: {
      type: Boolean,
      default: false
    },
    repoUrl: String,
    liveUrl: String
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
