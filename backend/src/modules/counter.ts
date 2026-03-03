import mongoose, { Schema, Document } from "mongoose";

interface ICounter extends Document {
  key: string;   
  seq: number;  
}

const counterSchema = new Schema<ICounter>({
  key: { type: String, required: true, unique: true },
  seq: { type: Number, default: 0 },
});

export const Counter =
  mongoose.models.Counter || mongoose.model<ICounter>("Counter", counterSchema);




/*
export async function getNextSequence(key: string): Promise<number> {
  const doc = await Counter.findOneAndUpdate(
    { key },                  // الوثيقة اللي بنزيدها
    { $inc: { seq: 1 } },     // ✅ زيادة ذرّية
    { new: true, upsert: true } // new: يرجّع بعد التحديث، upsert: ينشئها لو مش موجودة
  );

  return doc.seq;

  const orderNumber = await getNextSequence("orderNumber");
}
  */