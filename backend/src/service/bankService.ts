import { LIMIT } from "../constants/pagination";
import { bankInfoModel } from "../modules/bankInfo";
import { shopModel } from "../modules/shops";

interface Ibank {
    myuser: any, storeId: any, iban: string, bankName: string, name: string
}
export const createBank = async ({ myuser, storeId, iban, bankName, name }: Ibank) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    const findBank = await bankInfoModel.findOne({ shopId: storeId })
    if (findBank) {
        findBank.iban = iban;
        findBank.bankName = bankName;
        findBank.name = name;
        findBank.status = 'pending'
        if (!find.bankinfo) {
            find.bankinfo = {
                id: findBank._id,
                iban: "",
                bankName: "",
                name: "",
                status: "pending",
            };
        }
        find.bankinfo.name = name;
        find.bankinfo.bankName = bankName
        find.bankinfo.iban = iban;
        find.bankinfo.status = 'pending'
        await findBank.save();
        await find.save();
        return ({ status: 201, msg: "bank information has been updated successfully." });
    }
    const bank = await bankInfoModel.create({ iban, bankName, name, shopId: storeId })
    if (!find.bankinfo) {
        find.bankinfo = {
            id: bank._id,
            iban: bank.iban,
            bankName: bank.bankName,
            name: bank.name,
            status: 'pending'
        };
    }

    await find.save();
    return ({ status: 201, msg: " bank information has been Created successfully." });
}
interface Igetbank {
    myuser: any, storeId: any
}
export const getBank = async ({ myuser, storeId }: Igetbank) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }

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
    const shop = await shopModel.findOne({
        "bankinfo.id": _id,
    });
    if (!find) {
        return ({ status: 400, msg: "not found" });
    }
    if (!shop) {
        return ({ status: 400, msg: "not found" });
    }
    console.log(shop)
    shop.bankinfo!.status = "approved"
    find.status = "approved";
    await find.save();
    await shop.save();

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