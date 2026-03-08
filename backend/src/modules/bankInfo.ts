import mongoose, { Schema, Document, Types } from "mongoose";

export interface IBankInfo extends Document {
  userId: Types.ObjectId;
  iban: string;
  bankName: string;
  name: string;
  status: "approved" | "pending" |"rejected";
}

const bankInfoSchema = new Schema<IBankInfo>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    iban: {
      type: String,
      required: true,
      trim: true,
    },

    bankName: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["approved", "pending","rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const bankInfoModel = mongoose.model<IBankInfo>(
  "bankInfo",
  bankInfoSchema
);