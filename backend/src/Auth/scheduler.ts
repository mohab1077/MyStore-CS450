import cron from "node-cron";
import { fetchLatestDollarLyPost } from "./telegramRate";
import { dollarPriceModel } from "../modules/dollarPrice";

export function startTelegramRateJob() {
    cron.schedule("0 9 * * *", async () => {
        try {
            const data = await fetchLatestDollarLyPost();
            console.log("Latest Telegram market rate:", data);
            const lastuptade = new Date();
            if (data.usd != null) {


                await dollarPriceModel.findOneAndUpdate(
                    {},           // bring first one      
                    { price: data.usd, lastuptade },
                    { upsert: true, new: true }  // if not there make new table
                );
            }
            // if something wrong we need to send nofication to admin 

        } catch (error) {
            console.error("Telegram rate job failed:", error);
        }
    });
}



export async function FirststartTelegramRateJob() {

    try {
        const data = await fetchLatestDollarLyPost();
        console.log("Latest Telegram market rate:", data);
        const lastuptade = new Date();
        if (data.usd != null) {


            await dollarPriceModel.findOneAndUpdate(
                {},           // bring first one      
                { price: data.usd, lastuptade },
                { upsert: true, new: true }  // if not there make new table
            );
        }
        // if something wrong we need to send nofication to admin 

    } catch (error) {
        console.error("Telegram rate job failed:", error);
    }
}