import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { CreateShop, editcategory, editShop, findShop, getcategory, showshops } from "../service/shopService";


const router = express.Router();


router.post("/CreateShop",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {websiteId,ShopName,shopNumber} = req.body
  const {status , msg} = await CreateShop({myuser,websiteId,ShopName,shopNumber})
  return res.status(status).json(msg)
}))

router.post("/findShop",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {websiteId} = req.body
  const {status , msg} = await findShop({websiteId})
  return res.status(status).json(msg)
}))


router.put("/edit",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const {ShopName , logo , description,shopNumber,defaultCurrency,id} = req.body
  const {status , msg} = await editShop({ShopName , logo , description,shopNumber,defaultCurrency,id})
  return res.status(status).json(msg)
}))

// show shops
router.get("/edit",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {status , msg} = await showshops({myuser})
  return res.status(status).json(msg)
}))
// crud category to my shop
router.get("/category",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const {id} = req.body
  const {status , msg} = await getcategory({id})
  return res.status(status).json(msg)
}))


router.put("/category",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const {id,categorys} = req.body
  const {status , msg} = await editcategory({id,categorys})
  return res.status(status).json(msg)
}))


// domain request
router.get("/domain",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const {id,domain} = req.body
  const {status , msg} = await domain({id,domain})
  return res.status(status).json(msg)
}))
// show requests of domain for the admin
//admin accept the domain 
// admin reject the domain 


export default router;