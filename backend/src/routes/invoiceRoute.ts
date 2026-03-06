import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { requestinvoice, showinvoice } from "../service/invoiceService";



const router = express.Router();


// show the old invoices has been paid to the traders 
router.post("/invoice",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId} = req.body
  const {status , msg} = await showinvoice({myuser,storeId})
  return res.status(status).json(msg)
}))


// request for money in hurry 
router.post("/invoice/fast",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,amount} = req.body
  const {status , msg} = await requestinvoice({myuser,storeId,amount})
  return res.status(status).json(msg)
}))









export default router;