
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    paymentId: {
      type: String,
      unique: true,
      required: true
    },
    gateway: {
      type: String,
      default: "test"
    },
    amount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["created", "success", "failed"],
      default: "created"
    }
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
