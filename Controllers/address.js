import { Address } from "../Models/Address.js";
export const addAddress = async (req , res)=>{
    const userId = req.user._id;
    const {fullName , address , city , state , country,pincode,phoneNumber} = req.body;
    const userAddress = await Address.create({
        userId , fullName , address , city , state , country,pincode,phoneNumber
});
    res.json({message:"Address added" , success:true, userAddress})
}

export const getAddress = async (req,res)=>{
    const userId = req.user._id
    let address = await Address.find({userId}).sort({createdAt:-1})
    let userAddress = address[0]
    res.json({message:'address' , userAddress, success:true})
}