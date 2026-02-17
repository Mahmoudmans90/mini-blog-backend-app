import { Router } from "express";
import {
  findByEmail,
  getUserById,
  signUpservices,
  UpdateOrCreateUser,
} from "../services/user.service.js";

const UserRouter = Router();
UserRouter.post("/signup", signUpservices);
UserRouter.put("/:id", UpdateOrCreateUser);
UserRouter.get("/findByEmail", findByEmail);
UserRouter.get("/:id", getUserById);

export default UserRouter;
