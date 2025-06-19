import express from "express";
import { deleteUserProfile, logOutUser, updateUserProfile } from "../controllers/profileController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const profileRouter = express.Router();

profileRouter.put("/update", authMiddleware, updateUserProfile);
profileRouter.delete("/delete-user", authMiddleware, deleteUserProfile );
profileRouter.post("/logout", authMiddleware, logOutUser );

export default profileRouter;