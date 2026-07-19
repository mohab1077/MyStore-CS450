import mongoose from "mongoose";
import { LIMIT } from "../constants/pagination";
import { Counter } from "../modules/counter";
import { invoiceModel } from "../modules/invoice";
import { shopModel } from "../modules/shops";

async function getNextSequence(key: string , session?: mongoose.ClientSession): Promise<number> {
    const doc = await Counter.findOneAndUpdate(
        { key },                  // الوثيقة اللي بنزيدها
        { $inc: { seq: 1 } },     // ✅ زيادة ذرّية
        { new: true, upsert: true , session } // new: يرجّع بعد التحديث، upsert: ينشئها لو مش موجودة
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
    const findinv = await invoiceModel.find({ storeId }).sort({ createdAt: -1 }).skip(skip)
        .limit(LIMIT);
    const total = await invoiceModel.countDocuments({ storeId });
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
export const requestinvoice = async ({
    myuser,
    storeId,
    amount
}: Ireq) => {

    const find = await shopModel.findById(storeId);

    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }

    if (myuser != find.userId.toString()) {
        return ({
            status: 400,
            msg: "this id for another shop please go to someone else on hacking"
        });
    }

    if (find.balance < amount) {
        return ({
            status: 400,
            msg: "You don't have enough money"
        });
    }

    if (find.Status == "banned") {
        return ({
            status: 400,
            msg: " your shop has been banned please contact the support for more information."
        });
    }

    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            const invoiceNumber =
                (await getNextSequence("invoice", session)).toString();

            await invoiceModel.create(
                [
                    {
                        invoiceNumber,
                        amountPaid: amount,
                        storeId,
                        request: true,
                        date: new Date()
                    }
                ],
                { session }
            );
        });

        return {
            status: 201,
            msg: "The invoice has been requested"
        };

    } catch (error: any) {
        return {
            status: 400,
            msg: error.message
        };

    } finally {
        await session.endSession();
    }
};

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

    const query: any[] = [
        { invoiceNumber: { $regex: `^${q}`, $options: "i" } }
    ];

    // سنة فقط
    if (/^\d{4}$/.test(q)) {
        const year = Number(q);

        const start = new Date(year, 0, 1);
        const end = new Date(year + 1, 0, 1);

        query.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    // شهر فقط مثل 2025-5
    else if (/^\d{4}-\d{1,2}$/.test(q)) {

        const [year, month] = q.split("-").map(Number);

        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 1);

        query.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    // يوم كامل مثل 2025-5-1
    else if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(q)) {

        const [year, month, day] = q.split("-").map(Number);

        const start = new Date(year, month - 1, day);
        const end = new Date(year, month - 1, day + 1);

        query.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    const results = await invoiceModel.find({
        $or: query
    }).limit(5);

    return ({ status: 200, msg: results });
}


interface Ilimitt {
    q: string;
    page: number
}
export const totalsearch = async ({ q, page }: Ilimitt) => {
    const skip = (page - 1) * LIMIT;

    const orQuery: any[] = [
        { invoiceNumber: { $regex: `^${q}`, $options: "i" } }
    ];

    // سنة فقط
    if (/^\d{4}$/.test(q)) {
        const year = Number(q);

        const start = new Date(year, 0, 1);
        const end = new Date(year + 1, 0, 1);

        orQuery.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    // شهر فقط مثل 2025-5
    else if (/^\d{4}-\d{1,2}$/.test(q)) {
        const [year, month] = q.split("-").map(Number);

        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 1);

        orQuery.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    // يوم كامل مثل 2025-5-1
    else if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(q)) {
        const [year, month, day] = q.split("-").map(Number);

        const start = new Date(year, month - 1, day);
        const end = new Date(year, month - 1, day + 1);

        orQuery.push({
            date: {
                $gte: start,
                $lt: end
            }
        });
    }

    const filter = { $or: orQuery };

    const results = await invoiceModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);

    const total = await invoiceModel.countDocuments(filter);

    return {
        status: 200,
        msg: {
            data: results,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    };
}