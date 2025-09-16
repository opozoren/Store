import { Router } from "express";
import typeController from "../controllers/typeController.js";
import validate from "../middlewares/schema.middleware.js";
import type from "../shemas/type.schems.js";
const router = Router();

router.post("/", validate(type), typeController.create);
router.get("/", typeController.getAll);
export default router;
