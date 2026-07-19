import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { createcopon, deletecopon, showcopon, validcopon } from "../service/coponsService";
import customerMiddleware from "../middlewares/customerMiddleware";
import { validate } from "../middlewares/validationMiddleware";
import { createCoponSchema, deleteCoponSchema, showCoponSchema, validCoponSchema } from "../validations/copon";

const router = express.Router();


// create copon of the store
router.post("/create",trederMiddleware, validate(createCoponSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId,Code,value,daysOfTheCopon} = req.body
  const {status , msg} = await createcopon({myuser,storeId,Code,value,daysOfTheCopon})
  return res.status(status).json(msg)
}))

// delete copon
router.delete("/",trederMiddleware, validate(deleteCoponSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {storeId,_id} = req.body
  const {status , msg} = await deletecopon({myuser,storeId,_id})
  return res.status(status).json(msg)
}))
// show copons of the store
router.post("/show",trederMiddleware, validate(showCoponSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {storeId} = req.body
  const page = Number(req.query.page) || 1;
  const {status , msg} = await showcopon({myuser,storeId,page})
  return res.status(status).json(msg)
}))
// for customer is copon available?  later.........  return _id , value
router.post("/valid",customerMiddleware, validate(validCoponSchema), asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId,copon} = req.body
  const {status , msg} = await validcopon({storeId,copon})
  return res.status(status).json(msg)
}))







export default router;