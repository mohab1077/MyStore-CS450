import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { acceptDomain, CreateShop, domainreq, domains, editcategory, editShop, findShop, getAllsearchshop, getbills, getcategory, getpayment, getsearchshop, getshopinfo, gettheme, getwebsite, payment, puttheme, rejectDomain, shopstatus, showbal, showshopbill, showshops, showshopsall, upbills } from "../service/shopService";
import adminMiddleware from "../middlewares/adminMiddleware";
import { validate } from "../middlewares/validationMiddleware";
import { createShopSchema, editShopCategorySchema, editShopSchema, findShopSchema, getPaymentsSchema, getShopCategorySchema, getShopInfoSchema, getThemeSchema, getWebsiteSchema, searchAllShopsSchema, searchShopSchema, showAllShopsSchema, showBalanceSchema, showShopBillsSchema, updatePaymentsSchema, updateShopBillSchema, updateShopStatusSchema, updateThemeSchema } from "../validations/shop";


const router = express.Router();


router.post("/CreateShop",trederMiddleware,  validate(createShopSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {websiteId,ShopName,shopNumber} = req.body
  const {status , msg} = await CreateShop({myuser,websiteId,ShopName,shopNumber})
  return res.status(status).json(msg)
}))

router.post("/findShop",trederMiddleware,  validate(findShopSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id 
  const {websiteId} = req.body
  const {status , msg} = await findShop({websiteId})
  return res.status(status).json(msg)
}))

router.get("/",trederMiddleware, validate(getShopInfoSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id 
  const{id} = req.query
  const {status , msg} = await getshopinfo({id,myuser})
  return res.status(status).json(msg)
}))
router.put("/edit",trederMiddleware, validate(editShopSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id 
  const {ShopName , logo , description,shopNumber,defaultCurrency,id,LyPayInfo} = req.body
  const {status , msg} = await editShop({ShopName , logo , description,shopNumber,defaultCurrency,id,LyPayInfo,myuser})
  return res.status(status).json(msg)
}))

// show shops
router.get("/myshops",trederMiddleware, asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {status , msg} = await showshops({myuser})
  return res.status(status).json(msg)
}))
// crud category to my shop
router.get("/category",trederMiddleware, validate(getShopCategorySchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {id} = req.query
  const {status , msg} = await getcategory({id,myuser})
  return res.status(status).json(msg)
}))


router.put("/category",trederMiddleware, validate(editShopCategorySchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {id,categorys} = req.body
  const {status , msg} = await editcategory({id,categorys,myuser})
  return res.status(status).json(msg)
}))


// domain request
router.post("/domain",trederMiddleware, asyncHandler (async(req:any , res)=>{//tested
   const myuser = req?.user?._id
  const {id,domain} = req.body
  const {status , msg} = await domainreq({id,domain,myuser})
  return res.status(status).json(msg)
}))
// show requests of domain for the admin
router.get("/domain/req",adminMiddleware, asyncHandler (async(req:any , res)=>{ // tested
    const page = Number(req.query.page) || 1;
  const {status , msg} = await domains({page})
  return res.status(status).json(msg)
}))
//admin accept the domain 
router.post("/accept",adminMiddleware, asyncHandler (async(req:any , res)=>{ //tested
  const {id} = req.body
  const {status , msg} = await acceptDomain({id})
  return res.status(status).json(msg)
}))
// admin reject the domain 
router.post("/reject",adminMiddleware, asyncHandler (async(req:any , res)=>{ //tested
  const {id} = req.body
  const {status , msg} = await rejectDomain({id})
  return res.status(status).json(msg)
}))

router.post("/balance",trederMiddleware,  validate(showBalanceSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId} = req.body
  const {status , msg} = await showbal({myuser,storeId})
  return res.status(status).json(msg)
}))

// payments availibe on the shop
router.put("/payments",trederMiddleware, validate(updatePaymentsSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId,payments} = req.body
  const {status , msg} = await payment({myuser,storeId,payments})
  return res.status(status).json(msg)
}))

router.get("/payments",trederMiddleware, validate(getPaymentsSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId} = req.query
  const {status , msg} = await getpayment({myuser,storeId})
  return res.status(status).json(msg)
}))
// 
// for banning shops
router.get("/showshops",adminMiddleware, validate(showAllShopsSchema), asyncHandler (async(req:any , res)=>{  //tested
  const myuser = req?.user?._id
  const page = Number(req.query.page) || 1;
  const {status , msg} = await showshopsall({myuser,page})
  return res.status(status).json(msg)
}))

// for who needs to pay
router.get("/billmang",adminMiddleware, validate(showShopBillsSchema), asyncHandler (async(req:any , res)=>{  //tested
  const myuser = req?.user?._id
  const page = Number(req.query.page) || 1;
  const {status , msg} = await showshopbill({myuser,page})
  return res.status(status).json(msg)
}))

// search for shops show limit 
router.get("/search",adminMiddleware, validate(searchShopSchema), asyncHandler(async (req: any, res) => { //tested
  const q = req.query.q;
  const { status, msg } = await getsearchshop({ q })
  return res.status(status).json(msg)
}))
// search for shops show all


router.get("/Allsearch",adminMiddleware, validate(searchAllShopsSchema), asyncHandler(async (req: any, res) => { // tested
  const q = req.query.q;
  const page = Number(req.query.page) || 1;
  const { status, msg } = await getAllsearchshop({ q,page })
  return res.status(status).json(msg)
}))
// edit status ban or active
router.post("/shopstatus",adminMiddleware, validate(updateShopStatusSchema), asyncHandler(async (req: any, res) => { //tested
  const {_id,Status} = req.body
  const { status, msg } = await shopstatus({_id,Status })
  return res.status(status).json(msg)
}))
// show the total balance of all shops by admin
router.get("/getbiils",adminMiddleware, asyncHandler(async (req: any, res) => { //tested
  const { status, msg } = await getbills()
  return res.status(status).json(msg)
}))
// uptate the balance of the shop and create invoice by admin
router.post("/bills",adminMiddleware, validate(updateShopBillSchema), asyncHandler(async (req: any, res) => { //tested
  const {_id,amount} = req.body
  const { status, msg } = await upbills({_id,amount})
  return res.status(status).json(msg)
}))

router.get("/theme",trederMiddleware, validate(getThemeSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId} = req.query
  const {status , msg} = await gettheme({myuser,storeId})
  return res.status(status).json(msg)
}))

router.put("/theme",trederMiddleware,  validate(updateThemeSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId,bgColor,btColor} = req.query
  const {status , msg} = await puttheme({myuser,storeId,bgColor,btColor})
  return res.status(status).json(msg)
}))


router.get("/website" , validate(getWebsiteSchema), asyncHandler (async(req:any , res)=>{ //tested
  const {websiteId} = req.query
  const {status , msg} = await getwebsite({websiteId})
  return res.status(status).json(msg)
}))

// 
export default router;