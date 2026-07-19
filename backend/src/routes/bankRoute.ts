import express from "express"
import trederMiddleware from "../middlewares/trederMiddleware";
import asyncHandler from "../Errors/asyncHandler";
import { acceptbank, createBank, getBank, getBankforadmin, rejectbank, showrequestedbank } from "../service/bankService";
import adminMiddleware from "../middlewares/adminMiddleware";
import { validate } from "../middlewares/validationMiddleware";
import { acceptBankSchema, createBankSchema, getBankForAdminSchema, getBankSchema, rejectBankSchema, showRequestedBankSchema } from "../validations/bank";

const router = express.Router();

// create bank acc information of geting payments and edit

router.post("/create", trederMiddleware, validate(createBankSchema), asyncHandler(async (req: any, res) => { // tssted
  const myuser = req?.user?._id
  const { storeId, iban, bankName, name } = req.body
  const { status, msg } = await createBank({ myuser, storeId, iban, bankName, name })
  return res.status(status).json(msg)
}))


router.post("/get/admin", adminMiddleware, validate(getBankForAdminSchema), asyncHandler(async (req: any, res) => { //tested
  const { _id } = req.body;
  const { status, msg } = await getBankforadmin({ _id })
  return res.status(status).json(msg)
})) 
// get

router.post("/get", trederMiddleware, validate(getBankSchema), asyncHandler(async (req: any, res) => { // tested
  const myuser = req?.user?._id
  const { storeId } = req.body
  const { status, msg } = await getBank({ myuser, storeId })
  return res.status(status).json(msg)
}))

// show the requested bankinfo 
router.get("/", adminMiddleware, validate(showRequestedBankSchema), asyncHandler(async (req: any, res) => { // tested
  const page = Number(req.query.page) || 1;
  const { status, msg } = await showrequestedbank({ page })
  return res.status(status).json(msg)
}))
// approved the requested bankinfo
router.post("/accept", adminMiddleware, validate(acceptBankSchema), asyncHandler(async (req: any, res) => { //tested
  const { _id } = req.body
  const { status, msg } = await acceptbank({ _id })
  return res.status(status).json(msg)
}))
// rejected the request 
router.post("/reject", adminMiddleware, validate(rejectBankSchema), asyncHandler(async (req: any, res) => { //tested
  const { _id } = req.body
  const { status, msg } = await rejectbank({ _id })
  return res.status(status).json(msg)
}))

export default router;