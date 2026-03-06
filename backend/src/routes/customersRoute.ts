import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { getcsm, getcsmOrders } from "../service/customerService";


const router = express.Router();

 //show all customers of the shop
router.post("/customers",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId } = req.body
  const {status , msg} = await getcsm({storeId,myuser })
  return res.status(status).json(msg)
}))
 // show the orders has been paid from the customer
 router.post("/csmOrders",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId ,_id } = req.body
  const {status , msg} = await getcsmOrders({storeId,myuser ,_id })
  return res.status(status).json(msg)
}))

// show the orders pending , paid to customer middlware
// crud customer tabel


export default router;