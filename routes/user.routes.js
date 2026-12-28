import express from "express";
import { login } from "../controllers/user.controllers.js";
import { loginRateLimit } from "../middleware/loginRateLimit.js";

const authRouter = express.Router();

// authRouter.route("/register").post(register);
authRouter.route("/login").post(loginRateLimit, login);

export default authRouter;
