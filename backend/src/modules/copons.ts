import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICoupon extends Document {
  storeId: Types.ObjectId;
  Code: string;
  value: number;
  daysOfTheCopon: number;
  expiresAt: Date;  

}

const couponSchema = new Schema<ICoupon>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
    },

    Code: {
      type: String,
      required: true,
      trim: true,
    },

    value: {
      type: Number,
      required: true,
    },

    daysOfTheCopon: {
      type: Number,
      required: true,
    },
     expiresAt: { type: Date, required: true },
  },

  { timestamps: true }
);

export const couponModel = mongoose.model<ICoupon>(
  "copons",
  couponSchema
);