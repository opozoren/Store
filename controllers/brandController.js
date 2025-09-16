import { Brand } from "../models/store.model.js";
import { ApiError } from "../exceptions/api.exceptions.js";
import brandService from "../services/brand.service.js";
import logger from "../utils/logger.js";
import { config } from "dotenv";
config();
class BrandController {
  async create(req, res, next) {
    const { name } = req.body;
    logger.info({ name: name }, "Create brand requested");
    try {
      const brand = await brandService.create(name);
      return res.json(brand);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
  async getAll(req, res, next) {
    logger.info("Get all brand requested");
    try {
      const brands = await brandService.getAll();
      return res.json(brands);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
}
export default new BrandController();
