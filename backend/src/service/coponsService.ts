import mongoose from "mongoose";
import { LIMIT } from "../constants/pagination";
import { couponModel } from "../modules/copons";
import { shopModel } from "../modules/shops";

interface Icopon {
    myuser: any
    , storeId: any
    , _id?: string,
    Code: string,
    value: number,
    daysOfTheCopon: number
}

export const createcopon = async ({ myuser, storeId, Code, value, daysOfTheCopon }: Icopon) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    

    if(find.Status == 'banned'){
         return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }

    const findCopon = await couponModel.findOne({ storeId, Code });
    if (findCopon) {
        return ({ status: 400, msg: "this copon Created before please use Another one" })
    }
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + daysOfTheCopon);
    await couponModel.create({ storeId, Code, value, daysOfTheCopon, expiresAt })
    return ({ status: 200, msg: " copon has been Created." });
}

interface Idelcopon {
    myuser: any
    , storeId: any
    , _id: string,
}

export const deletecopon = async ({ myuser, storeId, _id }: Idelcopon) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if(find.Status == 'banned'){
         return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    await couponModel.findByIdAndDelete(_id)
    return ({ status: 200, msg: " copon has been Deleted." });
}

interface Ishowcopon {
    myuser: any
    , storeId: any,
    page: number
}

export const showcopon = async ({ myuser, storeId, page }: Ishowcopon) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const copons = await couponModel.find({ storeId }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await couponModel.countDocuments({ storeId });
     return {
            status: 200,
            msg: {
                data: copons,
                page,
                totalPages: Math.ceil(total / LIMIT),
                total,
            },
        };

}

interface Ivalid {
    storeId: any, copon: string
}
export const validcopon = async ({ storeId, copon }: Ivalid) => {
    const findCopon = await couponModel.findOne({ storeId, Code: copon });
    if (!findCopon) {
        return ({ status: 400, msg: "copon not found" })
    }
    const now = new Date();

    if (findCopon.expiresAt < now) {
        return ({ status: 400, msg: "copon is expired" })
    }
    return ({ status: 200, msg: findCopon })
}