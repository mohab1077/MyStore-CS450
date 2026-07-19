import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import { contactShow, editContacts } from "../service/contactService";
import adminMiddleware from "../middlewares/adminMiddleware";
import { editContactSchema } from "../validations/contact";
import { validate } from "../middlewares/validationMiddleware";


const router = express.Router();


// show the contacts for all people of our company


router.get("/", asyncHandler (async(req:any , res)=>{ //tested
  const {status , msg} = await contactShow()
  return res.status(status).json(msg)
}))

// uptated the contact and emails of our company 

router.post("/",adminMiddleware, validate(editContactSchema), asyncHandler (async(req:any , res)=>{ //tested
  const { number, email } = req.body;
  const {status , msg} = await editContacts({ number, email })
  return res.status(status).json(msg)
}))






export default router;