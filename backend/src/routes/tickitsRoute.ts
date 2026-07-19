import express from "express"
import adminMiddleware from "../middlewares/adminMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { completetickits, sendtickits, showtickits } from "../service/tickitsService";
import { validate } from "../middlewares/validationMiddleware";
import { completeTicketSchema, createTicketSchema, showTicketsSchema } from "../validations/tickit";


const router = express.Router();


// show the tickits for admin

router.get("/",adminMiddleware, validate(showTicketsSchema), asyncHandler (async(req:any , res)=>{ //tested
  const page = Number(req.query.page) || 1;
  const {status , msg} = await showtickits({page}) 
  return res.status(status).json(msg)
}))

// send the tickits from anybody 


router.post("/", validate(createTicketSchema), asyncHandler (async(req:any , res)=>{ //tested
  const {storeId,subject,decription,email,number} = req.body
  const {status , msg} = await sendtickits({storeId,subject,decription,email,number}) 
  return res.status(status).json(msg)
}))



router.post("/admin",adminMiddleware, validate(completeTicketSchema), asyncHandler (async(req:any , res)=>{ //tested
  const {_id} = req.body
  const {status , msg} = await completetickits({_id}) 
  return res.status(status).json(msg)
}))




export default router;