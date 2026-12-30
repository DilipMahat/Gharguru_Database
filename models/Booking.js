import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, required: true, trim: true },
    slots: {
      type: [String],
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 1 && v.length <= 6,
        message: "A booking needs between 1 and 6 weekly slots",
      },
    },
    monthlyFee: { type: Number, required: true, min: 0 },
    message: { type: String, trim: true, maxlength: 300, default: "" },
    status: {
      type: String,
      enum: ["pending", "accepted", "declined", "cancelled", "active", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

bookingSchema.index({ student: 1, createdAt: -1 });
bookingSchema.index({ teacher: 1, status: 1 });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;