import express from 'express'
import mongoose from 'mongoose'
import userRouter from './Routes/user.js'
import productRouter from './Routes/product.js'
import cartRouter from './Routes/cart.js'
import addressRouter from "./Routes/address.js"
import paymentRouter from "./Routes/payment.js"
import bodyParser from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config()
const app = express()
const port = process.env.PORT

app.use(bodyParser.json())
app.use(cors({origin:true, methods:["GET","POST","PUT","DELETE"],credentials:true}))

// Home testing route
app.get('/',(req,res)=>{
    res.json({
        message: "Hey bro"
    })
})
// user route
app.use('/api/user',userRouter)

// product routes
app.use('/api/product', productRouter)

// cart routes
app.use('/api/cart',cartRouter)

// address routes
app.use('/api/address',addressRouter)

// payment routes
app.use('/api/payment',paymentRouter)

mongoose.connect(
    process.env.MONGO_URI,{
        dbName:"MERN_E_Commerce"
    }
).then(()=>console.log("MongoDb connected sucessfully...!")).catch((err)=>console.log(err))
app.listen(port ,()=>{
    console.log("Server is running on",`${port}`)
} )