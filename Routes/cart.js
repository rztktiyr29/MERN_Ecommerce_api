import express from 'express'
import { addToCart, clearCart, decreaseProductQty, removeProductFromCart, userCart } from '../Controllers/cart.js'
import { Authenticated } from '../Middlewares/auth.js'
const router = express.Router()

router.post('/add',Authenticated,addToCart) // add to cart
router.get('/user',Authenticated, userCart) //Get user cart
router.delete('/remove/:productId',Authenticated, removeProductFromCart) // remove product from cart
router.delete('/clear',Authenticated, clearCart) // clear cart
router.post('/--qty',Authenticated, decreaseProductQty) //Decrease product qty in cart

export default router