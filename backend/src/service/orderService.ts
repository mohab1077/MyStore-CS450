import { Types } from "mongoose";
import { orderModel } from "../modules/orders";
import { shopModel } from "../modules/shops"

interface Ishow {
    storeId: any, myuser: any
}
export const showOrdersTrader = async ({ storeId, myuser }: Ishow) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findOrders = await orderModel.find({ storeId, paymentStatus: 'paid' });
    return ({ status: 200, msg: findOrders })

}


interface IputOrders {
    storeId: any, myuser: any, _id: any,
    orderStatus: "processing" | "shipped" | "delivered";
}
export const putOrdersTrader = async ({ storeId, myuser, _id, orderStatus }: IputOrders) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }

    const findorder = await orderModel.findById(_id)
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    if (findorder.storeId != storeId) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    findorder.orderStatus = orderStatus;
    await findorder.save();
    return ({ status: 200, msg: "Order status updated successfully." });


}

interface Igettoday {
    storeId: any, myuser: any
}
export const gettodaySells = async ({ storeId, myuser }: Igettoday) => {


    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }


    const start = new Date();
    start.setHours(0, 0, 0, 0); // بداية اليوم

    const end = new Date();
    end.setHours(23, 59, 59, 999); // نهاية اليوم

    const salesToday = await orderModel.aggregate([
        {
            $match: {
                storeId: new Types.ObjectId(storeId),
                paymentStatus: "paid",
                orderDate: { $gte: start, $lte: end }
            }
        },
        {
            $group: {
                _id: null,
                totalSales: { $sum: "$totalAmount" },
                ordersCount: { $sum: 1 }
            }
        }
    ]);

    return ({ status: 200, msg: salesToday[0] || { totalSales: 0, ordersCount: 0 } })
}

interface Igethisto {
    storeId: any, myuser: any, startDate: Date, endDate: Date
}
export const getHistorySells = async ({ storeId, myuser, startDate, endDate }: Igethisto) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const result = await orderModel.aggregate([
        {
            $match: {
                storeId: new Types.ObjectId(storeId),
                paymentStatus: "paid",
                orderDate: {
                    $gte: new Date(startDate),
                    $lte: new Date(endDate)
                }
            }
        },
        {
            $group: {
                _id: null,
                totalSales: { $sum: "$totalAmount" },
                ordersCount: { $sum: 1 }
            }
        }
    ]);
    return ({ status: 200, msg: result[0] || { totalSales: 0, ordersCount: 0 } });


}

interface Igetmonth {
    storeId: any, myuser: any, month: number, year: number
}

export const getmonthlySells = async ({ storeId, myuser, month, year }: Igetmonth) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }

    // بداية الشهر
    const start = new Date(year, month - 1, 1);

    // بداية الشهر التالي
    const end = new Date(year, month, 1);

    const result = await orderModel.aggregate([
        {
            $match: {
                storeId: new Types.ObjectId(storeId),
                paymentStatus: "paid",
                orderDate: {
                    $gte: start,
                    $lt: end
                }
            }
        },
        {
            $group: {
                _id: null,
                totalSales: { $sum: "$totalAmount" },
                ordersCount: { $sum: 1 }
            }
        }
    ]);
    return {
        status: 200,
        msg: result[0] || { totalSales: 0, ordersCount: 0 }
    };


}