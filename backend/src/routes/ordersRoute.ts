
import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { getHistorySells, getmonthlySells, gettodaySells, putOrdersTrader, showOrdersTrader } from "../service/orderService";

const router = express.Router();


// show orders of traders
router.get("/orders",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId} = req.body
  const {status , msg} = await showOrdersTrader({storeId,myuser})
  return res.status(status).json(msg)
}))

// upteda the orders of traders .. status 
router.put("/orders",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId , _id , orderStatus} = req.body
  const {status , msg} = await putOrdersTrader({storeId,myuser,_id , orderStatus})
  return res.status(status).json(msg)
}))

// show the sells of today 
router.post("/sells",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId} = req.body
  const {status , msg} = await gettodaySells({storeId,myuser})
  return res.status(status).json(msg)
}))

// show the sells date to date

router.post("/sellsHistory",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,startDate , endDate} = req.body
  const {status , msg} = await getHistorySells({storeId,myuser,startDate ,endDate})
  return res.status(status).json(msg)
}))
// show monthly history with year 
router.post("/sellsmonthly",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,month , year} = req.body
  const {status , msg} = await getmonthlySells({storeId,myuser,month, year})
  return res.status(status).json(msg)
}))
// show orders of the customer later

// create order later

// upteda the payment status if its cash 



export default router;