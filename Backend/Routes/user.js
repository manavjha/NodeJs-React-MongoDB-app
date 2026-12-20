import express from "express";
import { Signup, getAllUsers, login} from "../Controllers/userController.js";
import auth from "../middleware/auth.js";
const router = express.Router();

// Define routes for user-related operations
router.get("/users",auth, getAllUsers);
// signup route
router.post("/users/signup",auth,Signup);
// login route
router.post("/users/login",auth,login); /*
router.get("/users/:id",auth ,getUserById);/* 
router.put("/users/:id",auth, updateUserById);
router.delete("/users/:id",auth, deleteUserById); */

export default router;