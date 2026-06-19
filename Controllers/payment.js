import Stripe from "stripe";
import { Payment } from "../Models/payment.js";
import { v4 as uuidv4 } from "uuid";
import dotenv from 'dotenv'

dotenv.config()

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// // ------------------ CREATE CHECKOUT ------------------
export const checkout = async (req, res) => {
  try {
    const { cartItems, userShipping, userId } = req.body;

    const orderId = `ORD-${uuidv4()}`;
    const amount = cartItems.reduce(
      (sum, item) => sum + Math.round(Number(item.price) ),
      0
    );
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: { name: item.title },
          unit_amount: (item.price / item.qty) * 100, // paise
        },
        quantity: item.qty,
      })),
      mode: "payment",
      success_url: `${req.headers.origin}/success/{CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/cancel`,
      
      metadata: {
        orderId,
        userId,
        userShipping: JSON.stringify(userShipping),
      },
    });
    console.log(req.headers.origin)
    await Payment.create({
      orderId,
      paymentId: session.id,
      userId,
      amount,
      cartItems,
      userShipping,
      status: "created",
    });

    res.json({
      checkoutUrl: session.url,
      orderId,
      paymentId: session.id,
      status: "created",
    });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ GET SUCCESS PAYMENT ------------------
export const getSuccessPayment = async (req, res) => {
  const id = req.params.id;

  try {
    const payment = await Payment.findOneAndUpdate(
      { paymentId: id }, // search condition
      { $set: { status: "paid" } }, // update
      { new: true } // return the updated doc
    );

    if (!payment) {
      console.log("Payment not found for:", session.id);
    }
    res.json({
      orderId: payment.orderId,
      paymentId: payment.paymentId,
      status: payment.status,
      cartItems: payment.cartItems,
      userShipping: payment.userShipping,
      amount: payment.amount,
    });
  } catch (err) {
    console.error("Error updating payment:", err);
  }
};

export const userAllOrders = async (req, res) => {
  try {
    const userId = req.user._id;

    const orders = await Payment.find({ userId: userId.toString() });

    console.log(userId)
    if (!orders || orders.length === 0) {
      return res.json({ success: false, message: "No orders placed", orders: [] });
    }

    const groupedOrders = orders.map(order => ({
      orderId: order.orderId,
      orderDate: order.orderDate,
      status: order.status,
      amount: order.amount,
      cartItems: order.cartItems
    }));

    res.json({ success: true, orders: groupedOrders });

  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const adminAllOrders = async (req, res) => {
  try {

    const orders = await Payment.find().sort({createdAt:-1});

    if (!orders || orders.length === 0) {
      return res.json({ success: false, message: "No orders placed", orders: [] });
    }

    const groupedOrders = orders.map(order => ({
      orderId: order.orderId,
      orderDate: order.orderDate,
      status: order.status,
      amount: order.amount,
      cartItems: order.cartItems
    }));

    res.json({ success: true, orders: groupedOrders });

  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};