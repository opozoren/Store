import { Router } from "express";
import deviceController from "../controllers/deviceController.js";
import validate from "../middlewares/schema.middleware.js";
import deviceSchema from "../shemas/device.schema.js";
const router = Router();

router.post("/",validate(deviceSchema), deviceController.create);
router.get("/", deviceController.getAll);
router.get("/:id", deviceController.getById);
export default router;
