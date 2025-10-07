import express from 'express'
import { login, profile, register, users } from '../Controllers/user.js'
import { Authenticated } from '../Middlewares/auth.js';

const router = express.Router()

// register user API
router.post('/register',register)  // /api/user/register
router.post('/login',login) //api/user/login
router.get('/all',users) //api/user/login
router.get('/profile',Authenticated,profile) //api/user/profile

export default router