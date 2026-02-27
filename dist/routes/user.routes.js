import { Router } from "express";
import { createUser, getUsers, updateUser, } from "../controllers/user.controller.js";
const router = Router();
router.post("/", createUser);
router.get("/", getUsers);
router.put("/:id", updateUser);
export default router;
//# sourceMappingURL=user.routes.js.map