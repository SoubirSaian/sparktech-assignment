import express from "express";
import { forgetPassword, loginUser, registerUser, resetPassword, verifyOtp } from "../controllers/authController.js";


const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/forget-password", forgetPassword);
authRouter.post("/verify-otp", verifyOtp);
authRouter.put("/reset-password", resetPassword);

export default authRouter;