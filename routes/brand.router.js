import validate from "../middlewares/schema.middleware.js";
import brand from "../shemas/brand.shema.js";
import { Router } from "express";
import brandController from "../controllers/brandController.js";
const router = Router();

router.post("/", validate(brand), brandController.create);
router.get("/", brandController.getAll);
export default router;
