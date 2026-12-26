const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    techStack: [{ type: String, trim: true }],
    liveUrl: { type: String, trim: true },
    githubUrl: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    category: {
      type: String,
      enum: ["fullstack", "frontend", "backend", "mobile", "other"],
      default: "fullstack",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
