import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { limitsearch, requestinvoice, showAllInvoices, showinvoice, totalsearch } from "../service/invoiceService";
import adminMiddleware from "../middlewares/adminMiddleware";
import { validate } from "../middlewares/validationMiddleware";
import { limitSearchInvoiceSchema, showAllInvoicesSchema, showInvoiceSchema, totalSearchInvoiceSchema } from "../validations/invoice";



const router = express.Router();


// show the old invoices has been paid to the traders 
router.post("/invoice", trederMiddleware, validate(showInvoiceSchema), asyncHandler(async (req: any, res) => { //tested
  const myuser = req?.user?._id
  const { storeId } = req.body
  const page = Number(req.query.page) || 1;
  const { status, msg } = await showinvoice({ myuser, storeId, page })
  return res.status(status).json(msg)
}))


// request for money in hurry 
/*
router.post("/invoice/fast", trederMiddleware, asyncHandler(async (req: any, res) => {
  const myuser = req?.user?._id
  const { storeId, amount } = req.body
  const { status, msg } = await requestinvoice({ myuser, storeId, amount })
  return res.status(status).json(msg)
})) */


// show the all invoices 
router.get("/", adminMiddleware, validate(showAllInvoicesSchema), asyncHandler(async (req: any, res) => {  /// tested
  const page = Number(req.query.page) || 1;
  const { status, msg } = await showAllInvoices({page})
  return res.status(status).json(msg)
}))

// search the invoices limit 

router.post("/limitsearch", adminMiddleware,validate(limitSearchInvoiceSchema), asyncHandler(async (req: any, res) => {  /// tested
  const q = req.query.q;
  const { status, msg } = await limitsearch({ q })
  return res.status(status).json(msg)
}))


// total search 

router.post("/allsearch", adminMiddleware, validate(totalSearchInvoiceSchema), asyncHandler(async (req: any, res) => {  /// tested
  const q = req.query.q;
  const page = Number(req.query.page) || 1;
  const { status, msg } = await totalsearch({ q,page })
  return res.status(status).json(msg)
}))





export default router;