import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPayment extends Document {
  storeId: Types.ObjectId;
  orderId: Types.ObjectId;

  provider: "cash" | "stripe" | "moamalat" | "Lypay";
  amount: number;
  currency: string;

  status: "pending" | "paid" | "failed" | "refunded";
  providerRef?: string; // reference from stripe / moamalat
}

const paymentSchema = new Schema<IPayment>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
      index: true,
    },

    orderId: {
      type: Schema.Types.ObjectId,
      ref: "orders",
      required: true,
      index: true,
    },

    provider: {
      type: String,
      enum: ["cash", "stripe", "moamalat" , "Lypay"],
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "LYD",
      uppercase: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      required: true,
      index: true,
    },

    providerRef: {
      type: String,
      trim: true,
      index: true, // مهم لو بتبحث به
    },
  },
  { timestamps: true }
);

/* ✅ مفيد للتقارير والفلترة */
paymentSchema.index({ storeId: 1, createdAt: -1 });

/* ✅ يمنع تكرار نفس عملية الدفع من مزود الدفع */
paymentSchema.index(
  { provider: 1, providerRef: 1 },
  { unique: true, sparse: true }
);

export const paymentModel = mongoose.model<IPayment>("payments", paymentSchema);