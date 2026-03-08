
import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { getHistorySells, getmonthlySells, gettodaySells, neworder, putOrdersTrader, showOrdersTrader } from "../service/orderService";
import customerMiddleware from "../middlewares/customerMiddleware";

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


// create order  from pending cart and negative the stock and create the payment table return _id  , all , copon check
router.post("/neworder",customerMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,method,copon,address} = req.body
  const {status , msg} = await neworder({storeId,myuser,method,copon,address})
  return res.status(status).json(msg)
}))
// falied .back the stock to the original order and put the payment as falided use _id

// success put the order as paid ,  also the payment as paid  use_id

// upteda the payment status if its cash 


// show orders of the customer later


export default router;