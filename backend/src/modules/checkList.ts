import mongoose, { Schema, Document } from "mongoose";

export interface IcheckList extends Document {
  orderId: string;
  expiresAt: Date;       
}

const checkListSchema = new Schema<IcheckList>(
  {
    orderId: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);


export const checkListModel = mongoose.model<IcheckList>("checklist", checkListSchema);