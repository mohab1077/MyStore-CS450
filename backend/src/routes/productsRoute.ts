import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { createprod, delprod, editprod, getAllsearch, getAllsearchtrader, getprod, getprodcategory, getprodcategorytrader, getprodTrader, getsearch, getsearchtrader } from "../service/productsService";
import { validate } from "../middlewares/validationMiddleware";
import { createProductSchema, deleteProductSchema, editProductSchema, getProductsByCategorySchema, getProductsSchema, getTraderProductsByCategorySchema, getTraderProductsSchema, searchAllProductsSchema, searchAllTraderProductsSchema, searchProductsSchema, searchTraderProductsSchema } from "../validations/product";

const router = express.Router();





// create product
router.post("/create", trederMiddleware,validate(createProductSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { id, name, price, description, imgs, attributes, stock, category } = req.body
  const { status, msg } = await createprod({ id, myuser, name, price, description, imgs, attributes, stock, category })
  return res.status(status).json(msg)
}))
// upteated a product
router.put("/edit", trederMiddleware, validate(editProductSchema), asyncHandler(async (req: any, res) => { // tested
  const myuser = req?.user?._id
  const { id, name, price, description, imgs, attributes, stock, category, _id, statuss } = req.body
  // id = _id of the product
  const { status, msg } = await editprod({ id, myuser, name, price, description, imgs, attributes, stock, category, _id, statuss })
  return res.status(status).json(msg)
}))
// delete a product 
router.delete("/prod", trederMiddleware, validate(deleteProductSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { id, _id } = req.body
  // id = _id of the product
  const { status, msg } = await delprod({ id, myuser, _id })
  return res.status(status).json(msg)
}))
// show products anyone , dont show the hidden one 

router.get("/prod", validate(getProductsSchema), asyncHandler(async (req: any, res) => { //tested    /// cashing

  const { websiteId } = req.query
   const page = Number(req.query.page) || 1;
  const { status, msg } = await getprod({ websiteId,page })
  return res.status(status).json(msg)
}))

// show prod with spiscf category

router.get("/prodCategory", validate(getProductsByCategorySchema) , asyncHandler(async (req: any, res) => { //tested  // cashing

  const { websiteId, category } = req.query
  const page = Number(req.query.page) || 1;
  const { status, msg } = await getprodcategory({ websiteId, category,page })
  return res.status(status).json(msg)
}))



// search for product show limit 
router.get("/search", validate(searchProductsSchema), asyncHandler(async (req: any, res) => { //tested
  const q = req.query.q;
  const { websiteId} = req.query
  const { status, msg } = await getsearch({ q,websiteId})
  return res.status(status).json(msg)
}))
// search for product show all


router.get("/Allsearch", validate(searchAllProductsSchema), asyncHandler(async (req: any, res) => { //tested
  const q = req.query.q;
  const page = Number(req.query.page) || 1;
  const { websiteId} = req.query
  const { status, msg } = await getAllsearch({ q,page,websiteId })
  return res.status(status).json(msg)
}))


// show products for trader 

router.get("/TraderProd", trederMiddleware, validate(getTraderProductsSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id 
  const { storeID} = req.query
   const page = Number(req.query.page) || 1;
  const { status, msg } = await getprodTrader({ storeID, myuser,page})
  return res.status(status).json(msg)
}))


//// trader

// show prod with spiscf category

router.get("/prodCategory/trader",trederMiddleware, validate(getTraderProductsByCategorySchema), asyncHandler(async (req: any, res) => { //tested
 const myuser = req?.user?._id
  const { storeID, category } = req.query
  const page = Number(req.query.page) || 1;
  const { status, msg } = await getprodcategorytrader({ storeID, category,page,myuser })
  return res.status(status).json(msg)
}))



// search for product show limit 
router.get("/search/trader",trederMiddleware, validate(searchTraderProductsSchema), asyncHandler(async (req: any, res) => { //tested
  const q = req.query.q;
  const myuser = req?.user?._id
   const { storeID} = req.query
  const { status, msg } = await getsearchtrader({ q,myuser,storeID })
  return res.status(status).json(msg)
}))
// search for product show all


router.get("/Allsearch/trader",trederMiddleware, validate(searchAllTraderProductsSchema), asyncHandler(async (req: any, res) => { //tested
  const q = req.query.q;
  const myuser = req?.user?._id
  const { storeID} = req.query
  const page = Number(req.query.page) || 1;
  const { status, msg } = await getAllsearchtrader({ q,page,storeID,myuser })
  return res.status(status).json(msg)
}))

export default router;