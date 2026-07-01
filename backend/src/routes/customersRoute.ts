import express from "express"
import asyncHandler from "../Errors/asyncHandler";
import trederMiddleware from "../middlewares/trederMiddleware";
import { changePasscsm, ConfirmCodecsm, getcsm, getcsmOrders, getinfocsm, getmyorders, Logincsm, putinfocsm, SendCodecsm, sighupcsm } from "../service/customerService";
import { forgotPasswordLimiter } from "../middlewares/limit";
import customerMiddleware from "../middlewares/customerMiddleware";


const router = express.Router();

 //show all customers of the shop
router.post("/customers",trederMiddleware , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId } = req.body
  const page = Number(req.query.page) || 1;
  const {status , msg} = await getcsm({storeId,myuser,page })
  return res.status(status).json(msg)
}))
 // show the orders has been paid from the customer
 router.post("/csmOrders",trederMiddleware , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {storeId ,_id } = req.body
  const page = Number(req.query.page) || 1;
  const {status , msg} = await getcsmOrders({storeId,myuser ,_id,page })
  return res.status(status).json(msg)
}))

// show the orders pending , paid to customer middlware
router.get("/myorders",customerMiddleware , asyncHandler (async(req:any , res)=>{ // tested
  const myuser = req?.user?._id
  const page = Number(req.query.page) || 1;
  const {status , msg} = await getmyorders({myuser,page})
  return res.status(status).json(msg)
}))
// rigester customer 
router.post("/sighup",asyncHandler (async(req , res)=>{ //tested
    const {email , password , phone , name,storeId} = req.body
    const {status , msg} = await sighupcsm({email , password , phone , name,storeId})
    return res.status(status).json(msg)
  }))

//login customer

router.post("/login",forgotPasswordLimiter,asyncHandler (async(req , res)=>{ //tested
    const {email , password,storeId} = req.body
    const {status , msg} = await Logincsm({email , password,storeId})
    return res.status(status).json(msg)
  }))
// uptate info 

router.get("/info",customerMiddleware , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {status , msg} = await getinfocsm({myuser})
  return res.status(status).json(msg)
}))


router.put("/info",customerMiddleware , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {name , email , phone,addresses} = req.body
  const {status , msg} = await putinfocsm({name , email , phone ,myuser,addresses })
  return res.status(status).json(msg)
}))
// forgot password section 


router.post("/sendCode", asyncHandler (async(req , res)=>{ //tested
  const {email,storeId} = req.body
  const {status , msg} = await SendCodecsm({email,storeId})
  return res.status(status).json(msg)
}))

router.post("/ConfirmCode",forgotPasswordLimiter, asyncHandler (async(req , res)=>{ //tested
  const {code,email,storeId ,password} = req.body
  const {status , msg} = await ConfirmCodecsm({code,email,storeId ,password})
  return res.status(status).json(msg)
}))



router.put("/pass",customerMiddleware , asyncHandler (async(req:any , res)=>{ //tested
  const myuser = req?.user?._id
  const {password} = req.body
  const {status , msg} = await changePasscsm({password,myuser})
  return res.status(status).json(msg)
}))


export default router;