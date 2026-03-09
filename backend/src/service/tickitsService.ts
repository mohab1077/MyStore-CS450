import { LIMIT } from "../constants/pagination";
import { ticketModel } from "../modules/tickits"
interface Ishow {
    page: number
}
export const showtickits = async ({ page }: Ishow) => {
    const skip = (page - 1) * LIMIT;
    const find = await ticketModel.find({ status: "pending" }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);;
    const total = await ticketModel.countDocuments({ status: "pending" });

    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}

interface Itickit {
    storeId: any;
    subject: string;
    decription: string;
    email: string;
    number: string;
}
export const sendtickits = async ({ storeId, subject, decription, email, number }: Itickit) => {
    await ticketModel.create({ storeId, subject, decription, email, number })
    return ({ status: 200, msg: "Your ticket has been created." });
}

interface Icom {
    _id: any
}
export const completetickits = async ({ _id }: Icom) => {
    const find = await ticketModel.findById(_id)
    if (!find) {
        return ({ status: 400, msg: " ticket not found." });
    }
    find.status = "complete";
    await find.save();
    return ({ status: 200, msg: " ticket has been updated." });
}