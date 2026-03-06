import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { createprod, delprod, editprod, getprod, getprodTrader } from "../service/productsService";

const router = express.Router();





// create product
router.post("/create",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {id , name , price , description ,imgs,attributes,stock,category}=req.body
  const {status , msg} = await createprod({id,myuser , name , price , description ,imgs,attributes,stock,category})
  return res.status(status).json(msg)
}))
// upteated a product
router.put("/edit",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {id , name , price , description ,imgs,attributes,stock,category ,_id}=req.body
  // id = _id of the product
  const {status , msg} = await editprod({id,myuser , name , price , description ,imgs,attributes,stock,category,_id})
  return res.status(status).json(msg)
}))
// delete a product 
router.delete("/prod",trederMiddleware , asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {id,_id}=req.body
  // id = _id of the product
  const {status , msg} = await delprod({id,myuser,_id})
  return res.status(status).json(msg)
}))
// show products anyone , dont show the hidden one 

router.get("/prod" , asyncHandler (async(req:any , res)=>{
  
  const {websiteId}=req.body
  
  const {status , msg} = await getprod({websiteId})
  return res.status(status).json(msg)
}))

// show products for trader 

router.get("/TraderProd" ,trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeID,}=req.body

  const {status , msg} = await getprodTrader({storeID,myuser})
  return res.status(status).json(msg)
}))








export default router;