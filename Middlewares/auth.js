import jwt from "jsonwebtoken"
import { User } from "../Models/User.js"
import dotenv from 'dotenv'

dotenv.config()

export const Authenticated = async (req , res ,next)=>{
    const token = req.header("Auth")
    if(!token) return res.json({message:"Login first"})
    const decoded = jwt.verify(token, process.env.JWT_SECRET,);
    // console.log(decoded)
    const id = decoded.userId
    let user = await User.findById(id)
    if(!user) return res.json ({message:"User not exist"})
    req.user = user
    next();
}

// middleware to restrict routes to admins only
export const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admins only.",
    });
  }
  next();
};
