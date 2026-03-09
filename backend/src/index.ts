
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";




dotenv.config();

const app = express();
const port = 5001;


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

//app.use("/user",userrout)


// for pictures
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ❗ Error Middleware 
app.use((err:any, req:any, res:any, next:any) => {
  console.error("ERROR 💥", err);
  return res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});




// fetures
// check the ids of the shops may it be another id shop (VERRY IMPORTANT !!) / done recheck
// do the pagination on all project later done
// do recheck for status of the shop ban or not done
// fix the payment request of shops its needs new table !! and delete the old ones code of it !!!  deleted we dont need that
// show bankinfo for every shop on admin control to he can pay !! // done with alone route
// show products with searching category for trader !!! 
// add the routs above  app.use("/user",userrout)



// after finish go to strip payment , then go dropshipping the orders then testing !!! 
// after finish the frontend check the themes sections  // change the themes on shop table


const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running at: http://0.0.0.0:${port}`);
});
// Safety net
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  server.close(() => process.exit(1));
});