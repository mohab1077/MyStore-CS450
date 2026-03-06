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
    const findOrders = await orderModel.find({ storeId });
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