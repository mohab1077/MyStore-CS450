import mongoose from "mongoose";
import { LIMIT } from "../constants/pagination";
import { bankInfoModel } from "../modules/bankInfo";
import { Counter } from "../modules/counter";
import { invoiceModel } from "../modules/invoice";
import { productModel } from "../modules/products";
import { shopModel } from "../modules/shops"
import { cache, clearWebsiteCache } from "../Auth/cacheConfig";

interface Icreate {
    myuser: any, websiteId: string, ShopName: string, shopNumber: string
}
export const CreateShop = async ({ myuser, websiteId, ShopName, shopNumber }: Icreate) => {
    websiteId = websiteId.trim().toLowerCase();
    if (websiteId == "admin" || websiteId == "user" || websiteId == "forget") {
        return ({ status: 400, msg: "this shop id already taken" });
    }
    const find = await shopModel.findOne({ websiteId })
    if (find) {
        return ({ status: 400, msg: "this shop id already taken" });
    }
    const count = await shopModel.countDocuments({ userId: myuser });
    if (count > 10) {
        return ({ status: 400, msg: "something wrong" });
    }
    await shopModel.create({ websiteId, ShopName, shopNumber, userId: myuser });
    return ({ status: 200, msg: "shop has been created" });

}

interface Ifind {
    websiteId: string;
}
export const findShop = async ({ websiteId }: Ifind) => {
    const find = await shopModel.findOne({ websiteId })
    if (find) {
        return ({ status: 400, msg: "this shop id already taken" });
    }

    return ({ status: 200, msg: find });

}

export const getshopinfo = async ({ id, myuser }: any) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "this id not found on db" });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    return ({ status: 200, msg: find });
}
interface IlyPay {
    name: string;
    BankName: string;
    Iban: string;
}
interface Ieditshop {
    ShopName: string;
    logo: string;
    description: string;
    shopNumber: string;
    defaultCurrency: string;
    id: string;
    LyPayInfo: IlyPay;
    myuser: any

}
export const editShop = async ({ ShopName, logo, description, shopNumber, id, myuser }: Ieditshop) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "this id not found on db" });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    clearWebsiteCache(find.websiteId)
    find.ShopName = ShopName;
    find.logo = logo;
    find.description = description;
    find.shopNumber = shopNumber;
    await find.save();
    return ({ status: 200, msg: "Information updated successfully." });
}
interface Ishow {
    myuser: any
}
export const showshops = async ({ myuser }: Ishow) => {
    const find = await shopModel.find({ userId: myuser }, { _id: 1, ShopName: 1, logo: 1, Status: 1, websiteId: 1 });
    if (!find) {
        return ({ status: 400, msg: "No shops found." });
    }
    return ({ status: 200, msg: find });
}
interface getcategory {
    id: any;
    myuser?: any
}

export const getcategory = async ({ id, myuser }: getcategory) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    return ({ status: 200, msg: find.category });
}


interface ieditcategory {
    id: any;
    categorys: string[]
    myuser?: any

}

export const editcategory = async ({ id, categorys, myuser }: ieditcategory) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    if (categorys.length > 20) {
        return ({ status: 400, msg: "The maximum number of categories allowed is 20." });
    }
    clearWebsiteCache(find.websiteId)

    const normalizedCategories = categorys.map((category) =>
        category.trim().toLowerCase()
    );

    const uniqueCategories = new Set(normalizedCategories);

    if (uniqueCategories.size !== normalizedCategories.length) {
        return {
            status: 400,
            msg: "Duplicate categories are not allowed.",
        };
    }

    // balmq

    const oldCategories = find.category;

    const deletedCategories = oldCategories.filter(
        (oldCategory) => !categorys.includes(oldCategory)
    );

    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            if (deletedCategories.length > 0) {
                await productModel.updateMany(
                    {
                        storeId: find._id,
                        category: { $in: deletedCategories },
                    },
                    {
                        $set: { status: "hidden" },
                    },
                    {
                        session
                    }
                );
            }

            find.category = categorys;

            await find.save({ session });
        });

        return {
            status: 200,
            msg: "Categories updated successfully."
        };

    } catch (error: any) {

        return {
            status: 400,
            msg: error.message
        };

    } finally {

        await session.endSession();
    }
}
interface Idomain {
    id: any;
    domain: string;
    myuser: any
}
export const domainreq = async ({ id, domain, myuser }: Idomain) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    if (find.domain != "") {
        return ({ status: 401, msg: "you already requested for a domain before for more information please contact us" });
    }

    find.domain = domain;
    find.domainStatus = "pending"
    find.save()
    return ({ status: 200, msg: "domain request has been sent" });
}
interface Idomainss {
    page: number
}
export const domains = async ({ page }: Idomainss) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.find({ domainStatus: "pending" }, {
        websiteId: 1, ShopName: 1, domain: 1, _id: 1
    }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await shopModel.countDocuments({ domainStatus: "pending" });
    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });

}
interface Idomainn {
    id: any;
}
export const acceptDomain = async ({ id }: Idomainn) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (find.domainStatus != "pending") {
        return ({ status: 401, msg: "something wrong happend" });
    }
    find.domainStatus = 'connected'
    find.save();
    return ({ status: 201, msg: "accepted the domain successfully." });

}


export const rejectDomain = async ({ id }: Idomainn) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (find.domainStatus != "pending") {
        return ({ status: 401, msg: "something wrong happend" });
    }
    find.domainStatus = 'rejected'
    find.save();
    return ({ status: 201, msg: "rejected the domain successfully." });

}

interface Ibal {
    myuser: any, storeId: any
}
export const showbal = async ({ myuser, storeId }: Ibal) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    return ({ status: 200, msg: find.balance });

}
type PaymentMethod = "cash" | "stripe" | "moamalat" | "Lypay";

interface Ipayment {
    myuser: any, storeId: any, payments: PaymentMethod[]
}
export const payment = async ({ myuser, storeId, payments }: Ipayment) => {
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
    if (payments.length == 0) {
        return ({ status: 400, msg: "must be Atleast one payment active." });
    }
    clearWebsiteCache(find.websiteId)
    find.activePayments = payments;
    find.save();
    return ({ status: 200, msg: "payemnts has been updated" });
}

export const getpayment = async ({ myuser, storeId }: any) => {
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

    return ({ status: 200, msg: find.activePayments });
}

interface Ishowalls {
    myuser: any, page: number
}
export const showshopsall = async ({ myuser, page }: Ishowalls) => {//pagination !!
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.find({}).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await shopModel.countDocuments({});
    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}


export const showshopbill = async ({ myuser, page }: Ishowalls) => {
    const skip = (page - 1) * LIMIT;

    const result = await shopModel.aggregate([
        {
            $match: {
                balance: { $gte: 1 },
                Status: "active",
            },
        },

        {
            $lookup: {
                from: "bankinfos",
                localField: "_id",
                foreignField: "shopId",
                as: "bankinfo",
            },
        },

        {
            $unwind: "$bankinfo",
        },

        {
            $match: {
                "bankinfo.status": "approved",
            },
        },

        {
            $sort: {
                createdAt: -1,
            },
        },

        {
            $facet: {
                data: [
                    { $skip: skip },
                    { $limit: LIMIT },
                ],

                totalData: [
                    { $count: "total" },
                ],
            },
        },
    ]);

    const data = result[0]?.data || [];
    const total = result[0]?.totalData?.[0]?.total || 0;

    return {
        status: 200,
        msg: {
            data,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        },
    };
};


interface IgetSearch {
    q: string;
}
export const getsearchshop = async ({ q }: IgetSearch) => {
    const results = await shopModel.find({
        $or: [
            { ShopName: { $regex: `^${q}`, $options: "i" } },
            { websiteId: { $regex: `^${q}`, $options: "i" } },
            { shopNumber: { $regex: `^${q}`, $options: "i" } }

        ]
    }).limit(5);
    return ({ status: 200, msg: results })

}

interface Iall {
    q: string;
    page: number
}
export const getAllsearchshop = async ({ q, page }: Iall) => {
    const skip = (page - 1) * LIMIT;
    const results = await shopModel.find({
        $or: [
            { ShopName: { $regex: `^${q}`, $options: "i" } },
            { websiteId: { $regex: `^${q}`, $options: "i" } },
            { shopNumber: { $regex: `^${q}`, $options: "i" } }

        ]
    }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await shopModel.countDocuments({
        $or: [
            { ShopName: { $regex: `^${q}`, $options: "i" } },
            { websiteId: { $regex: `^${q}`, $options: "i" } },
            { shopNumber: { $regex: `^${q}`, $options: "i" } }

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
interface Ishopstatus {
    _id: any;
    Status: "active" | "banned";
}
export const shopstatus = async ({ _id, Status }: Ishopstatus) => {
    const find = await shopModel.findById(_id);
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }
    clearWebsiteCache(find.websiteId)
    find.Status = Status;
    await find.save();
    return ({ status: 200, msg: "Status updated successfully." });
}


export const getbills = async () => {
    const result = await shopModel.aggregate([
        {
            $group: {
                _id: null,
                totalBalance: { $sum: "$balance" }
            }
        }
    ]);

    const total = result[0]?.totalBalance || 0;

    return { status: 200, msg: total };
}

export async function getNextSequence(key: string, session?: mongoose.ClientSession): Promise<number> {
    const doc = await Counter.findOneAndUpdate(
        { key },                  // الوثيقة اللي بنزيدها
        { $inc: { seq: 1 } },     // ✅ زيادة ذرّية
        { new: true, upsert: true, session } // new: يرجّع بعد التحديث، upsert: ينشئها لو مش موجودة
    );

    return doc.seq;


}
interface Iupbill {
    _id: any;
    amount: number;
}


export const upbills = async ({ _id, amount }: Iupbill) => {
    const find = await shopModel.findById(_id);

    if (!find) {
        return {
            status: 400,
            msg: "shop not found"
        };
    }

    if (find.Status == "banned") {
        return {
            status: 400,
            msg: "This shop Are Banned"
        };
    }

    if (find.balance < amount) {
        return {
            status: 400,
            msg: "The bill will become negative"
        };
    }

    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            find.balance -= amount;

            await find.save({ session });

            const invoiceNumber =
                (await getNextSequence("invoice", session)).toString();

            await invoiceModel.create(
                [
                    {
                        invoiceNumber,
                        amountPaid: amount,
                        storeId: _id,
                        date: new Date()
                    }
                ],
                { session }
            );
        });

        return {
            status: 200,
            msg: "Bill updated successfully"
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


export const gettheme = async ({ myuser, storeId }: any) => {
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

    return ({ status: 200, msg: find.themes });
}


export const puttheme = async ({ myuser, storeId, bgColor, btColor }: any) => {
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
    clearWebsiteCache(find.websiteId)
    find.themes.bgColor = bgColor
    find.themes.btColor = btColor
    await find.save()

    return ({ status: 200, msg: "colors has been updated" });
}

interface Igetwebsite {
    websiteId: string
}
export const getwebsite = async ({ websiteId }: Igetwebsite) => {
    const cacheKey = `website:${websiteId}`;

    const cachedWebsite = cache.get(cacheKey);

    if (cachedWebsite) {
        return {
            status: 200,
            msg: cachedWebsite,
        };
    }
    const find = await shopModel.findOne({ websiteId, Status: 'active' }, {
        ShopName: 1, logo: 1, description: 1, shopNumber: 1, category: 1, _id: 1, activePayments: 1, themes: 1
    })
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
    cache.set(cacheKey, find);

    return ({ status: 200, msg: find });
}