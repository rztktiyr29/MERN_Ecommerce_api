import express from 'express'
import { adminAllOrders, checkout , getSuccessPayment, userAllOrders } from '../Controllers/payment.js'
import { Authenticated, isAdmin } from '../Middlewares/auth.js';

// import bodyParser from "body-parser";
const router = express.Router()

router.post("/checkout",checkout)

router.get("/success/:id",getSuccessPayment);

router.get('/allorder',Authenticated,userAllOrders);

router.get("/admin/orders", Authenticated , isAdmin, adminAllOrders)

export default router;