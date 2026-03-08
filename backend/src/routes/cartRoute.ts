import express from "express"
import customerMiddleware from "../middlewares/customerMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { addcart, delcart, editcart } from "../service/cartService";



const router = express.Router();

// add to cart

router.post("/addcart",customerMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {_id,storeId} = req.body
  const {status , msg} = await addcart({_id,myuser,storeId})
  return res.status(status).json(msg)
}))

// edit the quantity of the cart check the quantity only
router.post("/editcart",customerMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {_id,storeId,quatity} = req.body
  const {status , msg} = await editcart({_id,myuser,storeId,quatity})
  return res.status(status).json(msg)
}))

// delete the prod from cart
router.delete("/cart",customerMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {_id,storeId} = req.body
  const {status , msg} = await delcart({_id,myuser,storeId})
  return res.status(status).json(msg)
}))
export default router;