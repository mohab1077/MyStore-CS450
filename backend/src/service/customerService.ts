import { customerModel } from "../modules/customers";
import { orderModel } from "../modules/orders";
import { shopModel } from "../modules/shops";

interface Igetcsm {
    storeId: any, myuser: any;
}
export const getcsm = async ({ storeId, myuser }: Igetcsm) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findcsm = await customerModel.find({ storeId }, {
        name: 1, phone: 1, _id: 1
    });
    return ({ status: 200, msg: findcsm })


}
interface Igetorder {
    storeId: any, myuser: any, _id: any
}
export const getcsmOrders = async ({ storeId, myuser, _id }: Igetorder) => {
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findorders = await orderModel.find({ customerId: _id, storeId })
    return ({ status: 200, msg: findorders })

}