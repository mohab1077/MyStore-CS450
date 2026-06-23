import mongoose, { Schema, Document, Types } from "mongoose";
interface themee {
  bgColor: string;
  btColor: string
}
interface IlyPay {
  name: string;
  BankName: string;
  Iban: string;
}

interface IBankInfo {
  id: Types.ObjectId;
  iban: string;
  bankName: string;
  name: string;
  status: "approved" | "pending" |"rejected";
}
const def: IlyPay = { name: "", BankName: "", Iban: "" }
export interface Ishop extends Document {
  websiteId: string;
  userId: Types.ObjectId;
  ShopName: string;
  logo: string;
  description: string;
  shopNumber: string;
  Status: "active" | "banned";
  defaultCurrency: string;
  themes: themee;
  domain: string;
  domainStatus: "pending" | "connected" | "rejected" | "";
  category: string[];
  balance: number;
  lastCalculatedBalance: Date;
  activePayments: string[];
  LyPayInfo: IlyPay;
  bankinfo: IBankInfo | null;
  // here u add the bankinfo id
}

const bankInfoSchema = new Schema<IBankInfo>(
  {
    id: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    iban: {
      type: String,
      default: "",
    },
    bankName: {
      type: String,
      default: "",
    },
    name: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["approved", "pending","rejected"],
      default: "pending",
    }
  },
  { _id: false }
);

const themeSchema = new Schema<themee>(
  {
    bgColor: {
      type: String,
      required: true,
      default: "#ffffff"
    },
    btColor: {
      type: String,
      required: true,
      default: "#000000"
    },
  },
  { _id: false }
);

const lyPaySchema = new Schema<IlyPay>(
  {
    name: { type: String, default: "" },
    BankName: { type: String, default: "" },
    Iban: { type: String, default: "" },
  },

  { _id: false }

);

const shopSchema = new Schema<Ishop>(
  {
    websiteId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    ShopName: {
      type: String,
      required: true,
    },

    logo: {
      type: String,
    },

    description: {
      type: String,
    },

    shopNumber: {
      type: String,
      required: true,
    },

    Status: {
      type: String,
      enum: ["active", "banned"],
      default: "active",
    },

    defaultCurrency: {
      type: String,
      default: "LYD",
    },

    themes: {
      type: themeSchema,
      default: () => ({})

    },

    domain: {
      type: String,
      default: ""
    },

    domainStatus: {
      type: String,
      enum: ["pending", "connected", "rejected", ""],
      default: "",
    },

    category: {
      type: [String],
      default: [],
    },

    balance: {
      type: Number,
      default: 0,
    },

    lastCalculatedBalance: {
      type: Date,
    },

    activePayments: {
      type: [String],
      default: [],
    },

    LyPayInfo: {
      type: lyPaySchema,
      default: def
    },
    bankinfo: {
      type: bankInfoSchema,
      default: null,
    }

  },
  {
    timestamps: true,
  }
);


shopSchema.index({ userId: 1 });
shopSchema.index({ domain: 1 });


export const shopModel = mongoose.model<Ishop>("shop", shopSchema);