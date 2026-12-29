import mongoose from "mongoose";

const tutorProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    subjects: { type: [String], default: [] },
    monthlyFee: { type: Number, default: 0, min: 0 },
    area: { type: String, trim: true, default: "" },
    bio: { type: String, trim: true, default: "" },
    availability: { type: [String], default: [] },
    location: {
      type: { type: String, enum: ["Point"] },
      coordinates: {
        type: [Number],
        default: undefined,
        validate: {
          validator: (v) =>
            v === undefined ||
            (v.length === 2 &&
              v[0] >= -180 && v[0] <= 180 &&
              v[1] >= -90 && v[1] <= 90),
          message: "coordinates must be [longitude, latitude]",
        },
      },
    },
    documents: [
      {
        name: { type: String, trim: true },
        url: { type: String, trim: true },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    verifyStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    rejectReason: { type: String, trim: true, default: "" },
    averageRating: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

tutorProfileSchema.index({ location: "2dsphere" });

const TutorProfile = mongoose.model("TutorProfile", tutorProfileSchema);

export default TutorProfile;