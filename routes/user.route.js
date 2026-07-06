import express from "express";
import {
    getUsers,
    getUserByUserName,
    createUser,
    updateUser,
    deleteUser,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/users", getUsers);
router.get("/user/:userName", getUserByUserName);
router.post("/create", createUser);
router.put("/update/:userName", updateUser);
router.delete("/delete/:userName", deleteUser);

export default router;
