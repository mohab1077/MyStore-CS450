import mongoose, { Schema, Document, Types } from "mongoose";

interface IAddress {
  name: string;        // مثلا: "Home"
  googleMapLink: string; // رابط Google Maps
}

export interface ICustomer extends Document {
  storeId: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  phone: string;

  addresses: IAddress[];
  
}

const addressSchema = new Schema<IAddress>(
  {
    name: { type: String, required: true, trim: true },
    googleMapLink: { type: String, required: true, trim: true },
  },
  { _id: true } 
);

const customerSchema = new Schema<ICustomer>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
      index: true,
    },

    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    password: { type: String, required: true },

    phone: { type: String, required: true },

    addresses: {
      type: [addressSchema],
      default: [],
    },

  },
  { timestamps: true }
);

customerSchema.index({ storeId: 1, email: 1 }, { unique: true });

export const customerModel = mongoose.model<ICustomer>(
  "customers",
  customerSchema
);