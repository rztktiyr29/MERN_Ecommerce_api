import { Cart } from "../Models/Cart.js";

// add to cart
export const addToCart = async (req, res) => {
    const { productId, title, price, qty, imgSrc } = req.body;
    const userId = req.user._id;

    let cart = await Cart.findOne({ userId })
    if (!cart) {
        cart = new Cart({ userId, items: [] })
    }
    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId)
    if (itemIndex > -1) {
        cart.items[itemIndex].qty += qty;
        cart.items[itemIndex].price += price * qty
    }
    else {
        cart.items.push({ productId, title, price, qty, imgSrc })
    }
    await cart.save()
    res.json({ message: "Item added to cart", success: true, cart })
}

// get user cart
export const userCart = async (req, res) => {
    const userId = req.user._id
    let cart = await Cart.findOne({ userId })
    if (!cart) {
        return res.json({
            messgae: "Cart not found",
            success: false
        })
    }
    res.json({ message: "user cart", cart, success: true })
}

// Remove product from cart
export const removeProductFromCart = async (req, res) => {
    const userId = req.user._id;
    const productId = req.params.productId;

    let cart = await Cart.findOne({ userId })
    if (!cart) {
        return res.json({
            message: "Cart not found",
            success: false
        })
    }
    cart.items = cart.items.filter((item) => item.productId.toString() !== productId)
    await cart.save()
    res.json({
        message: "Item removed from cart",
        success: true
    })
}

// Clear cart
export const clearCart = async (req, res) => {
    const userId = req.user._id;
    const cart = await Cart.findOne({ userId })
    if (!cart) {
        cart = new Cart({ userId, items: [] })
    }
    else {
        cart.items = []
    }
    await cart.save();
    res.json({
        message: "Cart cleared",
        success: true
    })
}

//Decrease quantity of the product in cart
export const decreaseProductQty = async (req, res) => {            
    const userId = req.user._id;
    const { productId, qty } = req.body
    const cart = await Cart.findOne({ userId })
    if (!cart) {
        cart = new Cart({ userId, items: [] })
    }
    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId)
    if (itemIndex > -1) {
        const item = cart.items[itemIndex]
        if (item.qty > qty) {
            const pricePerUnit = item.price / item.qty
            item.qty -= qty;
            item.price -= pricePerUnit * qty
        }
        else {
            cart.items.splice(itemIndex, 1)
        }

    }
    else {
        return res.json({
            message: "Item not present",
            success: false
        })
    }

    await cart.save();
    res.json({
        message: "Item qty decreased",
        success: true,cart
    })
}