import { customerModel } from "../modules/customers";
import { orderModel } from "../modules/orders";
import { shopModel } from "../modules/shops";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import crypto from "crypto";
import { mailTransporter } from "../Auth/config";
import { codeModel } from "../modules/codes";
import { LIMIT } from "../constants/pagination";
import { codecustomerModel } from "../modules/csmcodes";
import mongoose from "mongoose";


interface Igetcsm {
    storeId: any, myuser: any, page: number
}
export const getcsm = async ({ storeId, myuser, page }: Igetcsm) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findcsm = await customerModel.aggregate([
        {
            $match: {
                storeId: new mongoose.Types.ObjectId(storeId),
            },
        },

        {
            $lookup: {
                from: "orders",
                let: {
                    customerId: "$_id",
                    storeId: "$storeId",
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ["$customerId", "$$customerId"] },
                                    { $eq: ["$storeId", "$$storeId"] },
                                    { $eq: ["$paymentStatus", "paid"] },
                                ],
                            },
                        },
                    },

                    {
                        $group: {
                            _id: null,
                            total: {
                                $sum: "$totalAmount",
                            },
                        },
                    },
                ],
                as: "orders",
            },
        },

        {
            $addFields: {
                total: {
                    $ifNull: [
                        { $arrayElemAt: ["$orders.total", 0] },
                        0,
                    ],
                },
            },
        },

        {
            $project: {
                name: 1,
                phone: 1,
                total: 1,
            },
        },

        {
            $sort: {
                createdAt: -1,
            },
        },

        {
            $skip: skip,
        },

        {
            $limit: LIMIT,
        },
    ]);

    const total = await customerModel.countDocuments({ storeId });

    return ({
        status: 200, msg: {
            data: findcsm,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })


}
interface Igetorder {
    storeId: any, myuser: any, _id: any, page: number
}
export const getcsmOrders = async ({ storeId, myuser, _id, page }: Igetorder) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeId);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findorders = await orderModel.find({ customerId: _id, storeId, paymentStatus: "paid" }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await orderModel.countDocuments({ customerId: _id, storeId, paymentStatus: "paid" });
    return ({
        status: 200, msg: {
            data: findorders,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })

}

interface Isigncsm {
    email: string, password: string, phone: string, name: string, storeId: any
}
export const sighupcsm = async ({ email, password, phone, name, storeId }: Isigncsm) => {
    const find = await customerModel.findOne({ email, storeId });

    if (find) {
        return {
            status: 400,
            msg: "This email is already registered. Please try another email"
        };
    }

    if (!validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })) {
        return {
            status: 400,
            msg: "Password must contain uppercase, lowercase, number and symbol"
        };
    }
    const hashpass = await bcrypt.hash(password, 10);
    const findstore = await shopModel.findById(storeId);
    if (!findstore) {
        return {
            status: 400,
            msg: "shop not found"
        };
    }
    await customerModel.create({ email, password: hashpass, phone, name, storeId });

    return {
        status: 200,
        msg: "You have been signed up successfully"
    };
}


interface ILogin {
    email: string;
    password: string;
    storeId: any
}

const chang = (data: any) => {
    return jwt.sign(data, process.env.jwtpass || '')
}

export const Logincsm = async ({ email, password, storeId }: ILogin) => {
    const finduser = await customerModel.findOne({ email, storeId })

    if (!finduser) {
        return { msg: "The password or email is incorrect", status: 400 };
    }

    const pass = await bcrypt.compare(password, finduser.password)
    if (!pass) {
        return { msg: "The password or email is incorrect", status: 400 };
    }


    return ({ status: 200, msg: chang(finduser._id.toString()) });
}


interface Iget {
    myuser: any
}

export const getinfocsm = async ({ myuser }: Iget) => {
    const find = await customerModel.findById(myuser);
    if (!find) {
        return ({ status: 400, msg: "user not found" });
    }
    const data = {
        name: find.name, phone: find.phone, email: find.email, addresses: find.addresses
    }
    return ({ status: 200, msg: data });
}
interface IAddress {
    name: string;        // مثلا: "Home"
    googleMapLink: string; // رابط Google Maps
}
interface Iinfo {
    myuser: any
    name: string;
    phone: string;
    email: string;
    addresses: IAddress[]
}
export const putinfocsm = async ({ name, email, phone, myuser, addresses }: Iinfo) => {
    const find = await customerModel.findById(myuser);
    if (!find) {
        return ({ status: 400, msg: "user not found" });
    }
    find.name = name;
    find.email = email;
    find.phone = phone;
    find.addresses = addresses;
    await find.save()
    return ({ status: 200, msg: "Information updated successfully." });
}
interface Imyorder {
    myuser: any, page: number
}
export const getmyorders = async ({ myuser, page }: Imyorder) => {
    const skip = (page - 1) * LIMIT;
    const find = await orderModel.find({ customerId: myuser }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await orderModel.countDocuments({ customerId: myuser });
    return ({
        status: 200, msg: {
            data: find,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    });
}





function generateResetCode(): string {
    return crypto.randomInt(100000, 999999).toString(); // 6 digits
}
async function sendResetCodeEmail(
    to: string,
    code: string
) {
    await mailTransporter.sendMail({
        from: `"Your App" <${process.env.EMAIL_USER}>`,
        to,
        subject: "Password Reset Code",
        html: `
      <div style="font-family: Arial, sans-serif">
        <h2>Password Reset</h2>
        <p>Your reset code is:</p>
        <h1 style="letter-spacing:4px">${code}</h1>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
    });
}
interface ISendCode {
    email: string;
    storeId: any;
}
export const SendCodecsm = async ({ email, storeId }: ISendCode) => {

    const user = await customerModel.findOne({ email, storeId });


    if (!user) {
        return ({ status: 200, msg: "If the email exists, a code was sent." });
    }
    const code = generateResetCode();

    const hashedCode = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await codecustomerModel.create({ code: hashedCode, email: email, storeId, expiresAt })
    await sendResetCodeEmail(email, code);
    return ({ status: 200, msg: "If the email exists, a code was sent." });

}
interface IconfirmCode {
    email: string
    code: string;
    storeId: any;
    password: string;
}
export const ConfirmCodecsm = async ({ code, email, storeId, password }: IconfirmCode) => {
    const finduser = await customerModel.findOne({ email, storeId })

    if (!finduser) {
        return { status: 401, msg: "wrong code" };
    }
    const find = await codecustomerModel.findOne({ email, storeId })
    if (!find) {
        return ({ status: 402, msg: "wrong code" });
    }
    const comp = await bcrypt.compare(code, find.code);
    if (!comp) {
        return ({ status: 403, msg: "wrong code" });
    }

    if (!validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })) {
        return {
            status: 400,
            msg: "Password must contain uppercase, lowercase, number and symbol"
        };
    }
    const hashpass = await bcrypt.hash(password, 10);
    finduser.password = hashpass;
    await finduser.save();
    return ({ status: 200, msg: "password updated" });

}


interface IchangePass {
    myuser: any;
    password: string;
}
export const changePasscsm = async ({ password, myuser }: IchangePass) => {
    if (!validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })) {
        return {
            status: 400,
            msg: "Password must contain uppercase, lowercase, number and symbol"
        };
    }
    const findUser = await customerModel.findById(myuser);
    const hashpass = await bcrypt.hash(password, 10);
    if (!findUser) {
        return ({ status: 400, msg: "user not found" });

    }
    findUser.password = hashpass;
    await findUser.save();
    return ({ status: 200, msg: "password updated" });



}