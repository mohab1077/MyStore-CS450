
import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import { changePass, changePassword, ConfirmCode, getinfo, Login, putinfo, SendCode, sighup } from "../service/userService";

import { forgotPasswordLimiter } from "../middlewares/limit";
import adminOrTraderMiddle from "../middlewares/adminOrTraderMiddle";
import { validate } from "../middlewares/validationMiddleware";
import { changeUserPasswordSchema, changeUserPasswordWithOldSchema, confirmUserCodeSchema, loginUserSchema, sendUserCodeSchema, signupUserSchema, updateUserInfoSchema } from "../validations/user";

const router = express.Router();



router.post("/login",forgotPasswordLimiter, validate(loginUserSchema), asyncHandler (async(req , res)=>{ //tested
    const {email , password} = req.body
    const {status , msg,access} = await Login({email , password})
    return res.status(status).json({msg,access})
  }))

// create tager acc


router.post("/sighup", validate(signupUserSchema), asyncHandler (async(req , res)=>{ // tested
    const {email , password , phone , name} = req.body
    const {status , msg} = await sighup({email , password , phone , name})
    return res.status(status).json(msg)
  }))

  


router.post("/sendCode", validate(sendUserCodeSchema), asyncHandler (async(req , res)=>{ //tested
  const {email} = req.body
  const {status , msg} = await SendCode({email})
  return res.status(status).json(msg)
}))

router.post("/ConfirmCode",forgotPasswordLimiter, validate(confirmUserCodeSchema), asyncHandler (async(req , res)=>{ //tested
  const {code,email} = req.body
  const {status , msg,access} = await ConfirmCode({code,email})
  return res.status(status).json({msg,access})
}))


router.put("/pass",adminOrTraderMiddle , validate(changeUserPasswordSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {password} = req.body
  const {status , msg} = await changePass({password,myuser})
  return res.status(status).json(msg)
}))

router.put("/changepass",adminOrTraderMiddle , validate(changeUserPasswordWithOldSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {password,oldpassword} = req.body
  const {status , msg} = await changePassword({password,oldpassword,myuser})
  return res.status(status).json(msg)
}))

// 

router.get("/info",adminOrTraderMiddle , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {status , msg} = await getinfo({myuser})
  return res.status(status).json(msg)
}))


router.put("/info",adminOrTraderMiddle , validate(updateUserInfoSchema), asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const {name , email , phone} = req.body
  const {status , msg} = await putinfo({name , email , phone ,myuser })
  return res.status(status).json(msg)
}))


export default router;