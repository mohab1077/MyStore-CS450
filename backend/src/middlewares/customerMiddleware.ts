
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { customerModel } from "../modules/customers";





export interface reb extends Request {
    user?: any
}

const customerMiddleware = (req: reb, res: Response, next: NextFunction) => {
    const authorizationHeader = req.get("authorization");
    if (!authorizationHeader) {
        res.status(400).send("no auth")
        return
    }

    const token = authorizationHeader.split(" ")[1]
    if (!token) {
        res.status(400).send("no token")
        return
    }
    jwt.verify(token, process.env.jwtpass || '', async (err, payload) => {
        try {

            if (err) {
                res.status(400).send("something wrong")
                return
            }
            if (!payload) {
                res.status(400).send("no payload")
                return
            }

            const userPayload = payload as {
                email: string;
                storeId: string
            };
            const usera = await customerModel.findOne({ email: userPayload.email , storeId:userPayload.storeId  })
            req.user = usera
            next()
        } catch (error) {
            res.status(500).send("server error")
        }

    })

}
export default customerMiddleware