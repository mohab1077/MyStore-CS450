import { Counter } from "../modules/counter";
import { invoiceModel } from "../modules/invoice";
import { shopModel } from "../modules/shops";

async function getNextSequence(key: string): Promise<number> {
    const doc = await Counter.findOneAndUpdate(
        { key },                  // الوثيقة اللي بنزيدها
        { $inc: { seq: 1 } },     // ✅ زيادة ذرّية
        { new: true, upsert: true } // new: يرجّع بعد التحديث، upsert: ينشئها لو مش موجودة
    );

    return doc.seq;

}

interface Ishow {
    myuser: any, storeId: any
}
export const showinvoice = async ({ myuser, storeId }: Ishow) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findinv = await invoiceModel.find({ storeId, request: false }).sort({ createdAt: -1 });
    return ({ status: 200, msg: findinv });


}
interface Ireq {
    myuser: any, storeId: any, amount: number
}
export const requestinvoice = async ({ myuser, storeId, amount }: Ireq) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.balance < amount) {
        return ({ status: 400, msg: "You don't have enough money" });
    }
    const invoiceNumber = (await getNextSequence("invoice")).toString();
    await invoiceModel.create({ invoiceNumber, amountPaid: amount, storeId, request: true, date: new Date() })
    return ({ status: 201, msg: "The invoice has been requested" });
}


export const showAllInvoices = async ()=>{
    const find = await invoiceModel.find({})   /// pagination later!!
    return ({ status: 201, msg: find });
}

interface Ilimit{
    q:string;
}
export const limitsearch = async ({q}:Ilimit)=>{
 const results = await invoiceModel.find({
        $or: [
            { invoiceNumber: { $regex: `^${q}`, $options: "i" } },
            { date: { $regex: `^${q}`, $options: "i" } },
        ]
    }).limit(5);
    return ({ status: 200, msg: results })
}



export const totalsearch = async ({q}:Ilimit)=>{
 const results = await invoiceModel.find({
        $or: [
            { invoiceNumber: { $regex: `^${q}`, $options: "i" } },
            { date: { $regex: `^${q}`, $options: "i" } },
        ]
    })
    return ({ status: 200, msg: results })
}