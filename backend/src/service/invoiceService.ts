import { LIMIT } from "../constants/pagination";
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
    myuser: any, storeId: any, page: number
}
export const showinvoice = async ({ myuser, storeId, page }: Ishow) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findinv = await invoiceModel.find({ storeId, request: false }).sort({ createdAt: -1 }).skip(skip)
        .limit(LIMIT);
    const total = await invoiceModel.countDocuments({ storeId, request: false });
    return ({
        status: 200, msg: {
            data: findinv,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });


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
    if(find.Status == 'banned'){
         return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    const invoiceNumber = (await getNextSequence("invoice")).toString();
    await invoiceModel.create({ invoiceNumber, amountPaid: amount, storeId, request: true, date: new Date() })
    return ({ status: 201, msg: "The invoice has been requested" });
}

interface IshowAllInvoices {
    page: number
}
export const showAllInvoices = async ({ page }: IshowAllInvoices) => {
    const skip = (page - 1) * LIMIT;
    const find = await invoiceModel.find({}).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await invoiceModel.countDocuments({});

    return ({
        status: 201, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}

interface Ilimit {
    q: string;
    page?: number
}
export const limitsearch = async ({ q }: Ilimit) => {
    const results = await invoiceModel.find({
        $or: [
            { invoiceNumber: { $regex: `^${q}`, $options: "i" } },
            { date: { $regex: `^${q}`, $options: "i" } },
        ]
    }).limit(5);
    return ({ status: 200, msg: results })
}


interface Ilimitt {
    q: string;
    page: number
}
export const totalsearch = async ({ q, page }: Ilimitt) => {
    const skip = (page - 1) * LIMIT;
    const results = await invoiceModel.find({
        $or: [
            { invoiceNumber: { $regex: `^${q}`, $options: "i" } },
            { date: { $regex: `^${q}`, $options: "i" } },
        ]
    }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await invoiceModel.countDocuments({
        $or: [
            { invoiceNumber: { $regex: `^${q}`, $options: "i" } },
            { date: { $regex: `^${q}`, $options: "i" } },
        ]
    });

    return ({
        status: 200, msg: {
            data: results,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })
}