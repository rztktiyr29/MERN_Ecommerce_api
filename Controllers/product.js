import { Product } from "../Models/Product.js";

// add Product
export const addProduct = async (req , res)=>{
    const{title, description , price , category , qty , imgSrc} = req.body
    try{
        let product = await Product.create({title, description , price , category , qty , imgSrc})
        res.json({
            message:"Product added succesfully",
            success:true,
            product
        })
    }
    catch(error){
        res.json(error.message)
    }
}

// get all Products
export const getProducts = async (req,res) =>{
    let products = await Product.find().sort({createdAt:-1})
    res.json({message:"All products" , products})
}

// Get a specific Product
export const getProductById = async (req,res) =>{
    const id = req.params.id;
    let product = await Product.findById(id)
    if(!product){
        return res.json({message:"Invalid Id", success:false})
    }
    res.json({message:"specific prodcut",product})
}

// Update product by Id
export const updateProductById = async (req,res)=>{
    const id = req.params.id;
    try{
    let product = await Product.findByIdAndUpdate(id,req.body,{new:true})
    if(!product){
        return res.json({
            message:"Invalid id",
            success:false
        })}
    res.json({message:"Product has been upadted",success:true,product})
    
}
catch(error){
    res.json(error.message)
}
}

// delete a product
export const deleteProductById = async (req,res)=>{
    const id = req.params.id;
    try{
        let product = await Product.findByIdAndDelete(id)
        if(!product){
            return res.json({
                message:"Invalid Id",
                success:false
            })
        }
        res.json({
            message:"Product got deleted",
            success:true
        })
    }
    catch(error){
        res.json(error.message)
    }
}