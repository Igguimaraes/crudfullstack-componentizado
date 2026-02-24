import { Router } from "express";
import * as controller from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.js";
import { UserCreateSchema, UserPatchSchema } from "../schemas/user.schema.js";

const router = Router();

router.get("/", controller.getUsers);
router.post("/", validate(UserCreateSchema), controller.create);
router.put("/:id", validate(UserPatchSchema), controller.update);
router.delete("/:id", controller.remove);

export default router;
