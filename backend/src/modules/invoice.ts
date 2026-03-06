import mongoose, { Schema, Document, Types } from "mongoose";

export interface IInvoice extends Document {
  invoiceNumber: string;
  amountPaid: number;
  date: Date;
  storeId: Types.ObjectId;
  request? : boolean;
}

const invoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: {
      type: String,
      required: true,
      trim: true,
    },

    amountPaid: {
      type: Number,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
    },
      request: {
      type: Boolean,
      default:false
    }
  },
  { timestamps: true }
);

export const invoiceModel = mongoose.model<IInvoice>(
  "invoices",
  invoiceSchema
);