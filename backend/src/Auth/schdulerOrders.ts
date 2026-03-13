import cron from "node-cron";
import { checkListModel } from "../modules/checkList";
import { faliedorder } from "../service/orderService";

export const startExpireOrderJob = () => {

  cron.schedule("*/10 * * * *", async () => {
    try {
    
      const now = new Date();

      const expiredOrders = await checkListModel.find({
        expiresAt: { $lte: now }
      });

      for (const item of expiredOrders) {
        const _id = item.orderId;
        await faliedorder({_id});
        await checkListModel.deleteOne({ _id: item._id });

      }

      console.log("Expired orders checked:", expiredOrders.length);

    } catch (error) {
      console.error("Expire job error:", error);
    }
  });

};