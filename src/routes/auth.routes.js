import { Router } from "express";
import {
  login,
  logout,
  profile,
  register,
  verifyToken,
  getAllUsers,
  deleteUserById,
  updateProfile,
  getCurrentUser,
} from "../controllers/auth.controller.js";
import { authRequired } from "../middlewares/validateToken.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import {registerSchema, loginSchema} from '../schemas/auth.schemas.js'
import {isAdmin} from "../middlewares/isAdmin.js"

const router = Router();

router.post("/register", validateSchema(registerSchema), register);

router.post("/login", validateSchema(loginSchema), login);

router.post("/logout", logout);

router.get("/verify", verifyToken);

router.get("/me", authRequired, getCurrentUser);

router.put("/me",authRequired, updateProfile);

router.get("/users", authRequired, isAdmin, getAllUsers);

router.delete("/user/:id", authRequired, isAdmin, deleteUserById);

export default router;
