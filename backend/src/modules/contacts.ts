import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISupportContacts extends Document {

  number: string[];
  email: string[];
}

const supportContactsSchema = new Schema<ISupportContacts>(
  {

    number: {
      type: [String],
      default: [],
    },

    email: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export const supportContactsModel = mongoose.model<ISupportContacts>(
  "supportContacts",
  supportContactsSchema
);