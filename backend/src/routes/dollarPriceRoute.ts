import express from "express"

import asyncHandler from "../Errors/asyncHandler";
import adminMiddleware from "../middlewares/adminMiddleware";
import { editPrice, getPrice } from "../service/dollarPriceService";
import { validate } from "../middlewares/validationMiddleware";
import { editPriceSchema } from "../validations/dollar";


const router = express.Router();





router.post("/",adminMiddleware, validate(editPriceSchema), asyncHandler (async(req , res)=>{
  const {price} = req.body
  const {status , msg} = await editPrice({price})
  return res.status(status).json(msg)
}))

router.get("/",adminMiddleware, asyncHandler (async(req , res)=>{
  const {status , msg} = await getPrice()
  return res.status(status).json(msg)
}))




export default router;