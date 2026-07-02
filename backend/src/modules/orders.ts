import mongoose, { Schema, Document, Types } from "mongoose";

interface IOrderItem {
  productId: Types.ObjectId;
  name: string;
  quantity: number;
  
}
export interface IOrder extends Document {
  orderNumber: number; // auto inc
  storeId: Types.ObjectId;
  customerId: Types.ObjectId;
  products: IOrderItem[];
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed";
  orderStatus: "Processing" | "Shipped" | "Delivered" | "Pending" | "Cancelled";
  shippingAddress: string;
  orderDate: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "products",
      required: true,
    },
    quantity: { type: Number, required: true, min: 1 },
    name : {type: String, required: true}
  },
  { _id: false }
);

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: Number, unique: true, index: true },

    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
      index: true,
    },

    customerId: {
      type: Schema.Types.ObjectId,
      ref: "customers",
      required: true,
      index: true,
    },

    products: { type: [orderItemSchema], required: true, default: [] },

    totalAmount: { type: Number, required: true, min: 0 },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid" , "failed"],
      default: "pending",
      required: true,
      index: true,
    },

    orderStatus: {
      type: String,
      enum: ["Processing" , "Shipped" , "Delivered" , "Pending" , "Cancelled"],
      default: "Processing",
      required: true,
      index: true,
    },

    shippingAddress: { type: String, required: true },

    orderDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);


orderSchema.index({ storeId: 1, createdAt: -1 });

export const orderModel = mongoose.model<IOrder>("orders", orderSchema);