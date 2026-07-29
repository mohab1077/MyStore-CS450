
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import bankRoute from "./routes/bankRoute";
import cartRoute from "./routes/cartRoute";
import contactsRoute from "./routes/contactsRoute";
import coponsRoute from "./routes/coponsRoute";
import customersRoute from "./routes/customersRoute";
import invoiceRoute from "./routes/invoiceRoute";
import ordersRoute from "./routes/ordersRoute";
import productsRoute from "./routes/productsRoute";
import shopsRoute from "./routes/shopsRoute";
import tickitsRoute from "./routes/tickitsRoute";
import userRoute from "./routes/userRoute";
import uploadRoutes from "./routes/uploadRoutes";
import dollarPriceRoute from "./routes/dollarPriceRoute";
import { FirststartTelegramRateJob, startTelegramRateJob } from "./Auth/scheduler";
import { fetchLatestDollarLyPost } from "./Auth/telegramRate";
import nowpaymentsRoute from "./routes/nowpaymentsRoute";
import axios from "axios";
import MyPayRoute from "./routes/MyPayRoute";
import { startExpireOrderJob } from "./Auth/schdulerOrders";
import { perDayLimiter, perHourLimiter, perMinuteLimiter, perSecondLimiter } from "./middlewares/globalRateLimit";
import { startCacheMemoryCron } from "./Auth/schulderRam";




dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5001;
app.set("trust proxy", 1); // for render

//limition 
app.use(perSecondLimiter);
app.use(perMinuteLimiter);
app.use(perHourLimiter);
app.use(perDayLimiter);

app.use("/Mypay", MyPayRoute)

app.use(express.json());
app.use(cors());

// ✅ Health check (Render)
app.get("/health", (req, res) => {
  res.status(200).send("ok");
});





mongoose
  .connect(process.env.DATABASE_URL || "")
  .then(() => console.log("Mongo connected!"))
  .catch((err) => console.log("Failed to connect!", err));


app.use("/bank", bankRoute)
app.use("/cart", cartRoute)
app.use("/contact", contactsRoute)
app.use("/copon", coponsRoute)
app.use("/customer", customersRoute)
app.use("/invoice", invoiceRoute)
app.use("/order", ordersRoute)
app.use("/product", productsRoute)
app.use("/shop", shopsRoute)
app.use("/ticket", tickitsRoute)
app.use("/user", userRoute)
app.use("/dollar", dollarPriceRoute)

app.use("/webhooks", nowpaymentsRoute)


app.use("/upload", uploadRoutes);


// for pictures
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ❗ Error Middleware 
app.use((err: any, req: any, res: any, next: any) => {
  console.error("ERROR 💥", err);
  return res.status(err.status || 500).json(
     err.message || "Internal Server Error",
  );
});


const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running at: http://0.0.0.0:${port}`);
});


// fetures
// check the ids of the shops may it be another id shop (VERRY IMPORTANT !!) / done recheck
// do the pagination on all project later done
// do recheck for status of the shop ban or not done
// fix the payment request of shops its needs new table !! and delete the old ones code of it !!!  deleted we dont need that
// show bankinfo for every shop on admin control to he can pay !! // done with alone route
// show products with searching category for trader !!! done
// add the routs above  app.use("/user",userrout) done

// add telegram bot and fetch the prices from channel + add backup if channel faileds and let the admin add $ price + test it done
// fetch paymentsnow api to the backend for creating inovices + test it  done

 // cash , ly pay need solotion bulid the cancel route done
 // dropshipping canceled
//testing !!! 

// after finish the frontend check the themes sections  // change the themes on shop table
// check payment now for fixed rate WTF is happened with high fees on fixed rate mode !!!

// change the get mothodes from req.body to req.query it means from params !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// fix the cash . lypay for pending or paid (confimation)!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// fix get product by id for trader panel , get customer email for trader panel !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
//edit payment section when order can create multiple link payment .. to be only one link for each order

// when server are started
FirststartTelegramRateJob()
// it will run every day on 9am
startTelegramRateJob();

// for expired orders
startExpireOrderJob()

// for clear ram of cache 
startCacheMemoryCron()


// Safety net
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  server.close(() => process.exit(1));
});