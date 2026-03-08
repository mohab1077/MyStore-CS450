import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { acceptDomain, CreateShop, domainreq, domains, editcategory, editShop, findShop, getAllsearchshop, getcategory, getsearchshop, payment, rejectDomain, shopstatus, showbal, showshops, showshopsall } from "../service/shopService";
import adminMiddleware from "../middlewares/adminMiddleware";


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
  const {ShopName , logo , description,shopNumber,defaultCurrency,id,LyPayInfo} = req.body
  const {status , msg} = await editShop({ShopName , logo , description,shopNumber,defaultCurrency,id,LyPayInfo})
  return res.status(status).json(msg)
}))

// show shops
router.get("/myshops",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {status , msg} = await showshops({myuser})
  return res.status(status).json(msg)
}))
// crud category to my shop
router.get("/category",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {id} = req.body
  const {status , msg} = await getcategory({id,myuser})
  return res.status(status).json(msg)
}))


router.put("/category",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {id,categorys} = req.body
  const {status , msg} = await editcategory({id,categorys,myuser})
  return res.status(status).json(msg)
}))


// domain request
router.post("/domain",trederMiddleware, asyncHandler (async(req:any , res)=>{
   const myuser = req?.user?._id
  const {id,domain} = req.body
  const {status , msg} = await domainreq({id,domain,myuser})
  return res.status(status).json(msg)
}))
// show requests of domain for the admin
router.get("/domain/req",adminMiddleware, asyncHandler (async(req:any , res)=>{
  const {status , msg} = await domains()
  return res.status(status).json(msg)
}))
//admin accept the domain 
router.post("/accept",adminMiddleware, asyncHandler (async(req:any , res)=>{
  const {id} = req.body
  const {status , msg} = await acceptDomain({id})
  return res.status(status).json(msg)
}))
// admin reject the domain 
router.post("/reject",adminMiddleware, asyncHandler (async(req:any , res)=>{
  const {id} = req.body
  const {status , msg} = await rejectDomain({id})
  return res.status(status).json(msg)
}))

router.post("/balance",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId} = req.body
  const {status , msg} = await showbal({myuser,storeId})
  return res.status(status).json(msg)
}))


router.put("/payments",trederMiddleware, asyncHandler (async(req:any , res)=>{
  const myuser = req?.user?._id
  const {storeId,payments} = req.body
  const {status , msg} = await payment({myuser,storeId,payments})
  return res.status(status).json(msg)
}))

// 

router.get("/showshops",adminMiddleware, asyncHandler (async(req:any , res)=>{ /// pagination later!!
  const myuser = req?.user?._id
  const {status , msg} = await showshopsall({myuser})
  return res.status(status).json(msg)
}))

// search for shops show limit 
router.get("/search", asyncHandler(async (req: any, res) => {
  const q = req.query.q;
  const { status, msg } = await getsearchshop({ q })
  return res.status(status).json(msg)
}))
// search for shops show all


router.get("/Allsearch", asyncHandler(async (req: any, res) => {
  const q = req.query.q;
  const { status, msg } = await getAllsearchshop({ q })
  return res.status(status).json(msg)
}))
// edit status ban or active
router.post("/shopstatus", asyncHandler(async (req: any, res) => {
  const {_id,Status} = req.body
  const { status, msg } = await shopstatus({_id,Status })
  return res.status(status).json(msg)
}))



export default router;