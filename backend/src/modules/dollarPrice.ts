import mongoose, { Schema, Document, Types } from "mongoose";

export interface IdollarPrice extends Document {

  price: number
  lastuptade:Date
}

const dollarPriceSchema = new Schema<IdollarPrice>(
  {

    price: {
      type: Number
    },

    lastuptade: {
      type: Date,
    },
  },
  { timestamps: true }
);

export const dollarPriceModel = mongoose.model<IdollarPrice>(
  "dollarPrice",
  dollarPriceSchema
);