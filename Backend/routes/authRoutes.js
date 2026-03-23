import express from "express"
import {body} from "express-validator"
import {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword
} from "../controllers/authControllers.js"
import protect from "../middleware/auth.js"

const router=express.Router();

//validater middleware
const registerValidation=[
    body('username')
     .trim()
     .isLength({min:3})
     .withMessage("username should contain atleast 3 characters"),
    body("email")
     .isEmail()
     .normalizeEmail()
     .withMessage("enter a valid email"),
    body("password")
     .isLength({min:6})
     .withMessage("password should have 6 characters")
    
]

const loginValidation=[
    body("email")
     .isEmail()
     .normalizeEmail()
     .withMessage("enter valid email"),
    body("password")
     .isEmpty()
     .withMessage("password should not be empty")
]

//public routes
router.post("/register",registerValidation,register);
router.post("/login",loginValidation,login);

//protected routes
router.get("/profile",protect,getProfile);
router.put("/profile",protect,updateProfile)
router.post("/change-password",protect,changePassword)

export default router;