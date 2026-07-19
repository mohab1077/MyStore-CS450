import mongoose from "mongoose";
import { LIMIT } from "../constants/pagination";
import { bankInfoModel } from "../modules/bankInfo";
import { shopModel } from "../modules/shops";

interface Ibank {
    myuser: any, storeId: any, iban: string, bankName: string, name: string
}
export const createBank = async ({ myuser, storeId, iban, bankName, name }: Ibank) => {

    const session = await mongoose.startSession();

    try {
        let msg = "";

        await session.withTransaction(async () => {
            const find = await shopModel.findById(storeId).session(session);

            if (!find) {
                throw new Error("Shop not found.");
            }

            if (myuser != find.userId.toString()) {
                throw new Error("This ID belongs to another shop.");
            }

            if (find.Status == "banned") {
                throw new Error(
                    "Your shop has been banned. Please contact support."
                );
            }

            const findBank = await bankInfoModel
                .findOne({ shopId: storeId })
                .session(session);

            if (findBank) {
                findBank.iban = iban;
                findBank.bankName = bankName;
                findBank.name = name;
                findBank.status = "pending";

                await findBank.save({ session });

                msg = "Bank information has been updated successfully.";
                return;
            }

            const bank = await bankInfoModel.create(
                [
                    {
                        iban,
                        bankName,
                        name,
                        shopId: storeId,
                    },
                ],
                { session }
            );

            find.bankinfo = bank[0]._id;

            await find.save({ session });

            msg = "Bank information has been created successfully.";
        });

        return {
            status: 201,
            msg,
        };
    } catch (error: any) {
        return {
            status: 400,
            msg: error.message,
        };
    } finally {
        await session.endSession();
    }
}
interface Igetbank {
    myuser: any, storeId: any
}
export const getBank = async ({ myuser, storeId }: Igetbank) => {
    const find = await shopModel
        .findById(storeId)
        .populate("bankinfo");
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    console.log(find);
    return ({ status: 200, msg: find.bankinfo });

}

interface Ipagination {
    page: number;
}

export const showrequestedbank = async ({ page }: Ipagination) => {
    const skip = (page - 1) * LIMIT;
    const find = await bankInfoModel
        .find({ status: "pending" })
        .populate({
            path: "shopId",
            select: "ShopName shopNumber userId",
            populate: {
                path: "userId",
                select: "email",
            },
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await bankInfoModel.countDocuments({ status: "pending" });
    return {
        status: 200,
        msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        },
    };
}
interface Iacceptbank {
    _id: any
}
export const acceptbank = async ({ _id }: Iacceptbank) => {
    const find = await bankInfoModel.findById(_id);
    if (!find) {
        return ({ status: 400, msg: "not found" });
    }
    find.status = "approved";
    await find.save();

    return ({ status: 200, msg: "bank info approved" });
}


export const rejectbank = async ({ _id }: Iacceptbank) => {
    const find = await bankInfoModel.findById(_id);
    if (!find) {
        return ({ status: 400, msg: "not found" });
    }
    find.status = "rejected";
    await find.save();
    return ({ status: 200, msg: "bank info rejected" });
}
interface Igetbankadmin {
    _id: any
}
export const getBankforadmin = async ({ _id }: Igetbankadmin) => {
    const find = await bankInfoModel.findById(_id);
    if (!find) {
        return ({ status: 400, msg: "not found" });
    }
    return ({ status: 200, msg: find });
}