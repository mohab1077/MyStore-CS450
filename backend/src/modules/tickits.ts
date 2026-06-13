import mongoose, { Schema, Document, Types } from "mongoose";

export interface ITicket extends Document {
  storeId: string;
  subject: string;
  decription: string;
  email: string;
  number: string;
  status: "pending" | "complete";
}

const ticketSchema = new Schema<ITicket>(
  {
    storeId: {
      type: String,
      required: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    decription: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    number: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "complete"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const ticketModel = mongoose.model<ITicket>(
  "tickits",
  ticketSchema
);