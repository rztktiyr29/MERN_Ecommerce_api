import express from 'express'
import { addAddress, getAddress } from '../Controllers/address.js'
import { Authenticated } from '../Middlewares/auth.js';
const router = express.Router()

router.post("/add",Authenticated,addAddress) //and address
router.get('/get',Authenticated ,getAddress) //get address

export default router;