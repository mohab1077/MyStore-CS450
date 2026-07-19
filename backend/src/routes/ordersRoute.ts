
import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { cancelorder, completeRefund, confirmorder, faliedorder, getHistorySells, getHistorySellsadmin, getmonthlySells, getmonthlySellsadmin, getRefund, gettodaySells, gettodaySellsadmin, myorders, neworder, putOrdersTrader, showOrdersTrader, successorder } from "../service/orderService";
import customerMiddleware from "../middlewares/customerMiddleware";
import adminMiddleware from "../middlewares/adminMiddleware";
import { validate } from "../middlewares/validationMiddleware";
import { adminMonthlySalesSchema, adminSalesHistorySchema, cancelOrderSchema, completeRefundSchema, confirmOrderSchema, createOrderSchema, customerOrdersSchema, getRefundSchema, monthlySalesSchema, salesHistorySchema, showTraderOrdersSchema, todaySalesSchema, updateTraderOrderSchema } from "../validations/order";

const router = express.Router();


// show orders of traders
router.get("/orders", trederMiddleware, validate(showTraderOrdersSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId } = req.query;
  const page = Number(req.query.page) || 1;
  const { status, msg } = await showOrdersTrader({ storeId, myuser,page })
  return res.status(status).json(msg)
}))

// upteda the orders of traders .. status 
router.put("/orders", trederMiddleware, validate(updateTraderOrderSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId, _id, orderStatus } = req.body
  const { status, msg } = await putOrdersTrader({ storeId, myuser, _id, orderStatus })
  return res.status(status).json(msg)
}))

// show the sells of today 
router.post("/sells", trederMiddleware, validate(todaySalesSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId } = req.body
  const { status, msg } = await gettodaySells({ storeId, myuser })
  return res.status(status).json(msg)
}))

// show the sells date to date

router.post("/sellsHistory", trederMiddleware, validate(salesHistorySchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId, startDate, endDate } = req.body
  const { status, msg } = await getHistorySells({ storeId, myuser, startDate, endDate })
  return res.status(status).json(msg)
}))
// show monthly history with year 
router.post("/sellsmonthly", trederMiddleware, validate(monthlySalesSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId, month, year } = req.body
  const { status, msg } = await getmonthlySells({ storeId, myuser, month, year })
  return res.status(status).json(msg)
}))


// create order  from pending cart and negative the stock and create the payment table return _id  , all , copon check
router.post("/neworder", customerMiddleware, validate(createOrderSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId, method, copon, address } = req.body
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const { status, msg } = await neworder({ storeId, myuser, method, copon, address , baseUrl })
  return res.status(status).json(msg)
}))
// cancel order if it was payment method lypay , cash
router.post("/cancel",trederMiddleware , validate(cancelOrderSchema), asyncHandler(async (req: any, res) => {  //tested
  const { _id ,storeId } = req.body
  const myuser = req?.user?._id
  const { status, msg } = await cancelorder({ _id , storeId,myuser })
  return res.status(status).json(msg)
}))
// confirm order if it was payment method lypay , cash
router.post("/confirm",trederMiddleware, validate(confirmOrderSchema), asyncHandler(async (req: any, res) => { //tested
   const { _id ,storeId } = req.body
  const myuser = req?.user?._id
  const { status, msg } = await confirmorder({ _id ,storeId,myuser })
  return res.status(status).json(msg)
}))


// show orders of the customer later
router.get("/myorder", customerMiddleware, validate(customerOrdersSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId } = req.query;
  const page = Number(req.query.page) || 1;
  const { status, msg } = await myorders({ myuser, storeId,page })
  return res.status(status).json(msg)
}))



// show the sells of today 
router.post("/sells/admin", adminMiddleware, asyncHandler(async (req: any, res) => { //tested

  const { status, msg } = await gettodaySellsadmin()
  return res.status(status).json(msg)
}))

// show the sells date to date

router.post("/sellsHistory/admin", adminMiddleware, validate(adminSalesHistorySchema), asyncHandler(async (req: any, res) => { //tested

  const { startDate, endDate } = req.body
  const { status, msg } = await getHistorySellsadmin({ startDate, endDate })
  return res.status(status).json(msg)
}))
// show monthly history with year 
router.post("/sellsmonthly/admin", validate(adminMonthlySalesSchema), adminMiddleware, asyncHandler(async (req: any, res) => { //tested
  const { month, year } = req.body
  const { status, msg } = await getmonthlySellsadmin({ month, year })
  return res.status(status).json(msg)
}))
// upteda the payment status if its cash 


//get need refund 

router.get("/refund", adminMiddleware, validate(getRefundSchema), asyncHandler(async (req: any, res) => { //tested
  const page = Number(req.query.page) || 1;
  const { status, msg } = await getRefund(page);
  return res.status(status).json(msg)
}))

router.put("/refund", adminMiddleware, validate(completeRefundSchema), asyncHandler(async (req: any, res) => { //tested
  const {id} = req.body;
  const { status, msg } = await completeRefund(id);
  return res.status(status).json(msg)
}))

// update need refund to be refund as done
export default router;
