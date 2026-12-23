import express from "express";
import { Signup, getAllUsers, login } from "../Controllers/userController.js";
import auth, { authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

// Public routes: users must be able to register and log in without a JWT.
router.post("/users/signup", Signup);
router.post("/users/login", login);

// Private, admin-only route.
router.get("/users", auth, authorizeRoles("admin"), getAllUsers);

export default router;
