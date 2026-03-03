import { Router } from "express";
import * as userController from "./user.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";

const router = Router();

/* Auth */
router.post("/signup", userController.signup);
router.post("/login", userController.login);
router.patch("/", auth, userController.updateUser);
router.delete("/", auth, userController.deleteUser);
router.get("/", auth, userController.getUser);
export { router as userRouter };