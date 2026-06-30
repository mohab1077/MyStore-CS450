import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPayment extends Document {
  storeId: Types.ObjectId;
  orderId: Types.ObjectId;

  provider: "cash" | "stripe" | "moamalat" | "Lypay";
  amount: number;
  currency: string;

  status: "pending" | "paid" | "failed" | "refunded" |"needRefund";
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
      enum: ["pending", "paid", "failed", "refunded","needRefund"],
      default: "pending",
      required: true,
      index: true,
    },

    providerRef: {
      type: String,
      trim: true,
      
    },
  },
  { timestamps: true }
);

/* ✅ مفيد للتقارير والفلترة */
paymentSchema.index({ storeId: 1, createdAt: -1 });



export const paymentModel = mongoose.model<IPayment>("payments", paymentSchema);