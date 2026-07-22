import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import crypto from "crypto";
import { faliedorder, successorder } from "../service/orderService";
import { paymentModel } from "../modules/payments";
import mongoose from "mongoose";
import { orderModel } from "../modules/orders";
import { shopModel } from "../modules/shops";
import { checkListModel } from "../modules/checkList";





const router = express.Router();

router.post("/nowpayments", asyncHandler(async (req, res) => {
    try {
        const signature = req.headers["x-nowpayments-sig"] as string | undefined;

        if (!signature) {
            return res.status(400).json({ message: "missing signature" });
        }

        const ipnSecret = process.env.NOWPAYMENTS_IPN_SECRET;
        if (!ipnSecret) {
            return res.status(500).json({ message: "ipn secret not configured" });
        }

        const payload = JSON.stringify(req.body);

        const expectedSignature = crypto
            .createHmac("sha512", ipnSecret)
            .update(payload)
            .digest("hex");

        if (expectedSignature !== signature) {
            return res.status(401).json({ message: "invalid signature" });
        }

        const { payment_id, order_id, payment_status } = req.body;

        if (payment_status === "finished") {
            // paid
            const findpayment = await paymentModel.findOne({
                      orderId: order_id,
                    });
            
                    if (!findpayment) {
                      return res.status(400).json({ message: "payment not found" });
                    }
            
                    if (findpayment.status == "pending") {
            
                      const session = await mongoose.startSession();
            
                      try {
            
                        await session.withTransaction(async () => {
            
                          const findorder = await orderModel
                            .findById(findpayment.orderId)
                            .session(session);
            
                          if (!findorder) {
                            throw new Error("order not found");
                          }
            
                          if (findorder.paymentStatus == "pending") {
            
                            const findShop = await shopModel
                              .findById(findorder.storeId)
                              .session(session);
            
                            if (!findShop) {
                              throw new Error("something wrong");
                            }
            
                            await checkListModel.findOneAndDelete(
                              { orderId: findorder._id.toString() },
                              { session }
                            );
            
                            findorder.paymentStatus = "paid";
                            findShop.balance += findorder.totalAmount;
            
                            await findorder.save({ session });
                            await findShop.save({ session });
                          }
            
                          findpayment.status = "paid";
                          await findpayment.save({ session });
            
                        });
            
                        return res.status(200).json({
                          message: "Webhook handled successfully"
                        });
            
                      } catch (err: any) {
            
                        return res.status(400).json({
                          message: err.message
                        });
            
                      } finally {
            
                        await session.endSession();
            
                      }
                    }
                    else if (findpayment.status == "paid") {
                      return res.status(200).json({ message: "Webhook handled successfully" });
                    }
                    else if (findpayment.status == "failed") {
                      findpayment.status = "needRefund";
                      await findpayment.save();
                      return res.status(200).json({ message: "Webhook handled successfully" });
                    }
                    else {
                      return res.status(200).json({ message: "Webhook handled successfully" });
                    }
            // await Order.updateOne({ orderId: order_id }, { status: "paid" });
        } else if (payment_status === "failed") {
            // failed
            
            
        } else if (payment_status === "expired") {
            // expired
            
            
        } else if (payment_status === "refunded") {
            // refunded
        } else {
            // waiting / confirming / confirmed / sending
            // pending
        }

        return res.status(200).json({ ok: true, payment_id, order_id });
    } catch {
        return res.status(500).json({ message: "webhook error" });
    }
}))


export default router;