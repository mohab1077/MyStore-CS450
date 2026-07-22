import { usermodel } from "../modules/user";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import { codeModel } from "../modules/codes";
import crypto from "crypto";
import { mailTransporter } from "../Auth/config";





interface ILogin {
    email: string;
    password: string;
}

const chang = (data: any) => {
    return jwt.sign(data, process.env.jwtpass || '')
}

export const Login = async ({ email, password }: ILogin) => {
    const finduser = await usermodel.findOne({ email })

    if (!finduser) {
        return { msg: "The password or email is incorrect", status: 400 };
    }

    const pass = await bcrypt.compare(password, finduser.password)
    if (!pass) {
        return { msg: "The password or email is incorrect", status: 400 };
    }


    return ({ status: 200, msg: chang(finduser._id.toString()), access: finduser.type });
}

interface Isighup {
    name: string;
    email: string;
    password: string;
    phone: string;
}


export const sighup = async ({ email, password, phone, name }: Isighup) => {

    const find = await usermodel.findOne({ email });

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
    await usermodel.create({ email, password: hashpass, phone, name, type: "trader" });

    return {
        status: 200,
        msg: "You have been signed up successfully"
    };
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
}
export const SendCode = async ({ email }: ISendCode) => {

    const user = await usermodel.findOne({ email });


    if (!user) {
        return ({ status: 200, msg: "If the email exists, a code was sent." });
    }
    const code = generateResetCode();

    const hashedCode = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await codeModel.create({ code: hashedCode, email: email, expiresAt })
    await sendResetCodeEmail(email, code);
    return ({ status: 200, msg: "If the email exists, a code was sent." });

}
interface IconfirmCode {
    email: string
    code: string;
}
export const ConfirmCode = async ({ code, email }: IconfirmCode) => {
    const finduser = await usermodel.findOne({ email })

    if (!finduser) {
        return { status: 401, msg: "wrong code" };
    }
    const find = await codeModel.findOne({ email }).sort({ createdAt: -1 });
    if (!find) {
        return ({ status: 401, msg: "wrong code" });
    }
    const comp = await bcrypt.compare(code, find.code);
    if (!comp) {
        return ({ status: 401, msg: "wrong code" });
    }
    return ({ status: 200, msg: chang(finduser._id.toString()), access: finduser.type })
}


interface IchangePass {
    myuser: any;
    password: string;
}
export const changePass = async ({ password, myuser }: IchangePass) => {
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
    const findUser = await usermodel.findById(myuser);
    const hashpass = await bcrypt.hash(password, 10);
    if (!findUser) {
        return ({ status: 400, msg: "user not found" });

    }
    findUser.password = hashpass;
    await findUser.save();
    return ({ status: 200, msg: "password updated" });



}

interface IchangePassword {
    password: string;
    oldpassword:string
      myuser: any;
}
export const changePassword = async ({ password,oldpassword, myuser }: IchangePassword) => {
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
    const findUser = await usermodel.findById(myuser);
    const pass = await bcrypt.compare(oldpassword, findUser!.password)
     if (!pass) {
        return { msg: "The password is incorrect", status: 400 };
    }

    const hashpass = await bcrypt.hash(password, 10);
    if (!findUser) {
        return ({ status: 400, msg: "user not found" });

    }
    findUser.password = hashpass;
    await findUser.save();
    return ({ status: 200, msg: "password updated" });



}

interface Iget {
    myuser: any
}

export const getinfo = async ({ myuser }: Iget) => {
    const find = await usermodel.findById(myuser);
    if (!find) {
        return ({ status: 400, msg: "user not found" });
    }
    const data = {
        name: find.name, phone: find.phone, email: find.email
    }
    return ({ status: 200, msg: data });
}
interface Iinfo {
    myuser: any
    name: string;
    phone: string;
    email: string;
}
export const putinfo = async ({ name, email, phone, myuser }: Iinfo) => {
    const find = await usermodel.findById(myuser);
    if (!find) {
        return ({ status: 400, msg: "user not found" });
    }
    find.name = name;
    find.email = email;
    find.phone = phone;
    await find.save()
    return ({ status: 200, msg: "Information updated successfully." });
}