import express from "express"
import { addProduct, deleteProductById, getProductById, getProducts, updateProductById } from "../Controllers/product.js"
import { Authenticated, isAdmin } from "../Middlewares/auth.js"

const router = express.Router()

router.post('/add',Authenticated, isAdmin, addProduct) // add product
router.get("/all",getProducts) // get all product
router.get('/:id',getProductById) // get a specific product
router.put("/:id",Authenticated, isAdmin,updateProductById) // update a product
router.delete("/:id",Authenticated, isAdmin,deleteProductById)// delete a product

export default router