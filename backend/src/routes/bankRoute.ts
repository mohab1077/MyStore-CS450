import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { createBank, getBank } from "../service/bankService";

const router = express.Router();

// create bank acc information of geting payments and edit

router.post("/create",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,iban,bankName,name} = req.body
  const {status , msg} = await createBank({myuser,storeId,iban,bankName,name})
  return res.status(status).json(msg)
}))


// get

router.post("/get",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,iban,bankName,name} = req.body
  const {status , msg} = await getBank({myuser,storeId})
  return res.status(status).json(msg)
}))


export default router;