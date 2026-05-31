import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    videoUrl: { type: String, default: "" },
    content: { type: String, default: "" },
    durationMinutes: { type: Number, default: 20 }
  },
  { _id: true }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
    thumbnail: { type: String, default: "" },
    tags: [{ type: String, trim: true }],
    skills: [{ type: String, trim: true }],
    lessons: [lessonSchema],
    rating: { type: Number, default: 4.5 },
    studentsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

courseSchema.index({ title: "text", description: "text", category: "text", tags: "text", skills: "text" });

export default mongoose.model("Course", courseSchema);

