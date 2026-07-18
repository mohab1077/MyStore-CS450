import { Types } from "mongoose";
import { orderModel } from "../modules/orders";
import { shopModel } from "../modules/shops"
import { cartModel } from "../modules/cart";
import { Counter } from "../modules/counter";
import { productModel } from "../modules/products";
import { couponModel } from "../modules/copons";
import { paymentModel } from "../modules/payments";
import { LIMIT } from "../constants/pagination";
import axios from "axios";
import { dollarPriceModel } from "../modules/dollarPrice";
import { customerModel } from "../modules/customers";
import { checkListModel } from "../modules/checkList";
import { OrderContext } from "../classes/statePattren";
import { OrderStateFactory } from "../classes/orderStateFactory";

interface Ishow {
    storeId: any, myuser: any, page: number
}
export const showOrdersTrader = async ({ storeId, myuser, page }: Ishow) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findOrders = await orderModel.find({ storeId, paymentStatus: 'paid' }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await orderModel.countDocuments({ storeId, paymentStatus: 'paid' });
    return ({
        status: 200, msg: {
            data: findOrders,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })

}


interface IputOrders {
    storeId: any, myuser: any, _id: any,
    orderStatus: "Processing" | "Shipped" | "Delivered" | "Pending" | "Cancelled";
}
export const putOrdersTrader = async ({ storeId, myuser, _id, orderStatus }: IputOrders) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    const findorder = await orderModel.findById(_id)
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    if (findorder.storeId != storeId) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }

    const context = new OrderContext(
            OrderStateFactory.create(findorder.orderStatus)
        );

        const isChanged =
            orderStatus === "Cancelled"
                ? context.cancelOrder()
                : context.proceedToNext();

        // can not move the order to next or can not cancel the order

        if (!isChanged) {
            return {
                status: 400,
                msg: `Cannot move order from ${findorder.orderStatus} to ${orderStatus}`,
            };
        }

        const finalStatus = context.getStatus();
        // if we can move the order but the new status its not the same of next status 
        if (finalStatus !== orderStatus) {
            return {
                status: 400,
                msg: `Invalid status transition from ${findorder.orderStatus} to ${orderStatus}`,
            };
        }
        if(orderStatus == "Cancelled"){
            const find = await paymentModel.findOne({storeId:storeId , orderId :_id })
            if(!find){
                 return ({ status: 400, msg: "order not found on payment" });
            }
            find.status = "needRefund";
            await find.save()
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
interface Ineworder {
    storeId: any, myuser: any,
    method: "stripe" | "moamalat";
    copon: string;
    address: string;
    baseUrl: any

}

export async function getNextSequence(key: string): Promise<number> {
    const doc = await Counter.findOneAndUpdate(
        { key },                  // الوثيقة اللي بنزيدها
        { $inc: { seq: 1 } },     // ✅ زيادة ذرّية
        { new: true, upsert: true } // new: يرجّع بعد التحديث، upsert: ينشئها لو مش موجودة
    );

    return doc.seq;


}
export const neworder = async ({ storeId, myuser, method, copon, address, baseUrl }: Ineworder) => {
    const findCart = await cartModel.findOne({ status: "pending", storeId, userId: myuser });
    if (!findCart) {
        return ({ status: 400, msg: "cart not found" })
    }

    const orderNumber = await getNextSequence("orderNumber");

    let totalAmount = 0;
    for (const item of findCart.items) {
        const find = await productModel.findById(item.productId)
        if (!find) {
            return ({ status: 400, msg: "product not found" })
        }
        totalAmount += (find.price * item.quantity)
        if (find.stock < item.quantity) {
            return ({ status: 400, msg: `Not enough stock for ${find.name}. Available stock: ${find.stock}` })
        }
        find.stock -= item.quantity;
        await find.save();
    }

    const Lyprice = await dollarPriceModel.findOne({});
    if (!Lyprice) {
        return ({ status: 400, msg: "something wrong with LY" })
    }
    const DolarPrice = Math.floor(totalAmount / Lyprice.price) + 1;

    if (DolarPrice < 9) {
        return ({ status: 400, msg: "Your order total must be at least $9." })
    }


    if (copon != undefined) {
        const findCopon = await couponModel.findOne({ storeId, Code: copon });
        if (!findCopon) {
            return ({ status: 400, msg: "copon not found" })
        }
        const now = new Date();

        if (findCopon.expiresAt < now) {
            return ({ status: 400, msg: "copon is expired" })
        }
        const neg = totalAmount * findCopon.value / 100;
        totalAmount -= neg;
    }
    // create order
    const order = await orderModel.create({ orderNumber, storeId, customerId: myuser, products: findCart.items, totalAmount, shippingAddress: address })

    // open strip or moamalat or other payments sessions 
    let goingto;
    let providerRef = ""
    if (method == "stripe") {

        const res = await axios.post(
            "https://api.nowpayments.io/v1/invoice",
            {
                price_amount: DolarPrice,
                price_currency: "usd",
                order_id: order._id,
                ipn_callback_url: `${baseUrl}/webhooks/nowpayments`,
                success_url: `${baseUrl}/payment/success`,
                cancel_url: `${baseUrl}/payment/cancel`,
            },
            {
                headers: {
                    "x-api-key": process.env.NOWPAYMENTS_API_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        const invoice = res.data;

        const paymentRes = await axios.post(
            "https://api.nowpayments.io/v1/invoice-payment",
            {
                iid: invoice.id,
                pay_currency: "usdttrc20",
                order_description: "Test product"
            },
            {
                headers: {
                    "x-api-key": process.env.NOWPAYMENTS_API_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        const invoicePayment = paymentRes.data;

        const paymentLink = `https://nowpayments.io/payment?iid=${invoice.id}&paymentId=${invoicePayment.payment_id}`;

        goingto = paymentLink;
        providerRef = res.data.id;
    }
    else if (method == "moamalat") {
        const customer = await customerModel.findById(myuser);
        if (!customer) {
            return ({ status: 400, msg: "error something wrong with customer" })
        }
        const res = await axios.post(
            "https://mypay.ly/pay/api/v1/authentication/token",
            {
                client_id: process.env.MyPayClientID,
                secret_id: process.env.MypayClientSecret
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
        const token = res.data.data.access_token;


        const resmypay = await axios.post(
            "https://mypay.ly/pay/api/v1/payment/create",
            {
                amount: totalAmount.toString(),
                currency: "LYD",
                return_url: "https://yourstore.com/payment/success", // later
                cancel_url: "https://yourstore.com/payment/cancel", // later
                custom: order._id,
                payment_gateway: "moamalat",
                full_name: customer.name,
                email: customer.email,
                phone: customer.phone
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        )
        goingto = resmypay.data.data.payment_url;
        providerRef = resmypay.data.data.token;
        const expires = new Date(Date.now() + 30 * 60 * 1000);
        await checkListModel.create({ orderId: order._id.toString(), expiresAt: expires })
    }
    else {
        //goingto = ""  go to waiting for confrimation on frontend
    }
    findCart.status = "complete";
    await findCart.save();
    await paymentModel.create({ storeId, orderId: order._id, provider: method, amount: totalAmount, providerRef })

    return ({ status: 200, msg: { order: order, goingto, method: method } })

}
interface Isucc {
    _id: any
}
export const successorder = async ({ _id }: Isucc) => {
    const findorder = await orderModel.findById(_id);
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    const findShop = await shopModel.findById(findorder.storeId);
    if (!findShop) {
        return ({ status: 400, msg: "something not found" })
    }
    if (findorder.paymentStatus == "paid") {
        return ({ status: 400, msg: "order has been paid before" })
    }
    findShop.balance += findorder.totalAmount;
    findorder.paymentStatus = 'paid';
    await findorder.save();
    await findShop.save();
    const findpayment = await paymentModel.findOne({ orderId: _id });
    if (!findpayment) {
        return ({ status: 400, msg: "something went wrong pls check db" })
    }
    findpayment.status = 'paid'
    await findpayment.save()
    return ({ status: 200, msg: "payment has been paid" });

}

export const faliedorder = async ({ _id }: Isucc) => {
    const findorder = await orderModel.findById(_id);
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    if (findorder.paymentStatus == "failed") {
        return ({ status: 400, msg: "order alredy checked" })
    }
    if (findorder.paymentStatus == "paid") {
        return ({ status: 400, msg: "order has been paid before" })
    }
    for (const item of findorder.products) {
        const findprod = await productModel.findById(item.productId);
        if (!findprod) {
            return ({ status: 400, msg: "something went wrong pls check db" })
        }
        findprod.stock += item.quantity;
        await findprod.save();
    }

    const findpayment = await paymentModel.findOne({ orderId: _id });
    if (!findpayment) {
        return ({ status: 400, msg: "something went wrong pls check db" })
    }
    findpayment.status = 'failed'
    findorder.paymentStatus = "failed";
    await findpayment.save()
    await findorder.save()
    return ({ status: 200, msg: "payment has been failed" });
}
interface Imyroder {
    myuser: any;
    storeId: any;
    page: number
}
export const myorders = async ({ myuser, storeId, page }: Imyroder) => {
    const skip = (page - 1) * LIMIT;
    const find = await orderModel.find({ storeId, customerId: myuser }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await orderModel.countDocuments({ storeId, customerId: myuser });
    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}


///// new things for admin 




export const gettodaySellsadmin = async () => {


    const start = new Date();
    start.setHours(0, 0, 0, 0); // بداية اليوم

    const end = new Date();
    end.setHours(23, 59, 59, 999); // نهاية اليوم

    const salesToday = await orderModel.aggregate([
        {
            $match: {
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

interface Igethistoadmin {
    startDate: Date, endDate: Date
}
export const getHistorySellsadmin = async ({ startDate, endDate }: Igethistoadmin) => {

    const result = await orderModel.aggregate([
        {
            $match: {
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

interface Igetmonthadmin {
    month: number, year: number
}

export const getmonthlySellsadmin = async ({ month, year }: Igetmonthadmin) => {

    // بداية الشهر
    const start = new Date(year, month - 1, 1);

    // بداية الشهر التالي
    const end = new Date(year, month, 1);

    const result = await orderModel.aggregate([
        {
            $match: {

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



interface Iconfirm {
    _id: any, storeId: any, myuser: any
}
export const confirmorder = async ({ _id, storeId, myuser }: Iconfirm) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    const findorder = await orderModel.findById(_id);
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    const findpayment = await paymentModel.findOne({ orderId: _id });
    if (!findpayment) {
        return ({ status: 400, msg: "something went wrong pls check db" })
    }
    if (findpayment.provider != "Lypay" && findpayment.provider != "cash") {
        return ({ status: 400, msg: "something went wrong " })
    }
    findorder.paymentStatus = 'paid';
    await findorder.save();
    findpayment.status = 'paid'
    await findpayment.save()
    return ({ status: 200, msg: "payment has been paid" });

}

export const cancelorder = async ({ _id, storeId, myuser }: Iconfirm) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    const findorder = await orderModel.findById(_id);
    if (!findorder) {
        return ({ status: 400, msg: "order not found" })
    }
    if (findorder.paymentStatus == "paid") {
        return ({ status: 400, msg: "order has been paid before" })
    }
    const findpayment = await paymentModel.findOne({ orderId: _id });
    if (!findpayment) {
        return ({ status: 400, msg: "something went wrong pls check db" })
    }
    if (findpayment.provider != "Lypay" && findpayment.provider != "cash") {
        return ({ status: 400, msg: "something went wrong " })
    }

    for (const item of findorder.products) {
        const findprod = await productModel.findById(item.productId);
        if (!findprod) {
            return ({ status: 400, msg: "something went wrong pls check db" })
        }
        findprod.stock += item.quantity;
        await findprod.save();
    }
    findpayment.status = 'failed'
    await findpayment.save()
    return ({ status: 200, msg: "payment has been failed" });
}



export const getRefund = async (page: number) => {
    const skip = (page - 1) * LIMIT;
    const find = await paymentModel
        .find({ status: "needRefund" })
        .populate({
            path: "orderId",
            select: "orderNumber customerId totalAmount",
            populate: {
                path: "customerId",
                select: "email phone",
            },
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await paymentModel.countDocuments({ status: "needRefund" });
    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}

export const completeRefund = async (id: any) => {
    const find = await paymentModel.findById(id);
    if (!find) {
        return { status: 400, msg: "something went wrong pls check db" }
    }
    if (find.status != "needRefund") {
        return { status: 400, msg: "something went wrong pls check db" }
    }
    find.status = "refunded";
    await find.save();
    return ({ status: 200, msg: "Refund has been Complete" });
}