import mongoose, { Schema, Document, Types } from "mongoose";

interface ICartItem {
  productId: Types.ObjectId;
  quantity: number;
  price:number;
  name :string;

}

export interface ICart extends Document {
  storeId: Types.ObjectId;
  userId: Types.ObjectId;
  items: ICartItem[];
  status: "pending" | "complete";
}

const cartItemSchema = new Schema<ICartItem>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "products",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
     price : {
      type: Number,
      required: true
     },
    name:{
      type:String,
      required: true
    }

  },
  { _id: false }
);

const cartSchema = new Schema<ICart>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "shop",
      required: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    items: {
      type: [cartItemSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["pending", "complete"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const cartModel = mongoose.model<ICart>("carts", cartSchema);