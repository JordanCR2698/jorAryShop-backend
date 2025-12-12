import express from "express";
import{
    registerUser,
    loginUser,
    getUserProfile,
}from "../controllers/usersControllers.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile/:id", getUserProfile);
// router.get("/", getUserList);

export default router;