import express, { Request, Response } from "express";
import crypto from "node:crypto";
import { paymentModel } from "../modules/payments";
import { orderModel } from "../modules/orders";
import { checkListModel } from "../modules/checkList";
import { shopModel } from "../modules/shops";
import mongoose from "mongoose";

const router = express.Router();

interface IMyPayWebhookPayload {
  event: string;
  type: string;
  transaction_id: string;
  token: string;
  trx_ref: string;
  status: string;
  gateway: string;
  amount: number;
  currency: string;
  timestamp: string;
}

router.post(
  "/hook",
  express.raw({ type: "*/*" }),
  async (req: Request, res: Response) => {
    try {
      const signature = req.header("x-mypay-signature");
      const secret = process.env.MYPAY_WEBHOOK_SECRET;

      if (!signature) {
        return res.status(400).json({ message: "Missing signature" });
      }

      if (!secret) {
        return res.status(500).json({ message: "Webhook secret missing" });
      }

      const rawBody = req.body as Buffer;

      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(rawBody)
        .digest("hex");

      const isValid =
        expectedSignature.length === signature.length &&
        crypto.timingSafeEqual(
          Buffer.from(expectedSignature, "utf8"),
          Buffer.from(signature, "utf8")
        );

      if (!isValid) {
        return res.status(401).json({ message: "Invalid signature" });
      }

      const payload = JSON.parse(
        rawBody.toString("utf8")
      ) as IMyPayWebhookPayload;

      const orderToken = payload.token;
      //const transactionId = payload.transaction_id;
      const event = payload.event;
      const status = payload.status;

      if (event === "payment.success" && status === "success") {
        const findpayment = await paymentModel.findOne({
          providerRef: orderToken,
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

      }
    } catch (error) {
      console.error("Webhook error:", error);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;