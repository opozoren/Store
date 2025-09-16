import { ApiError } from "../exceptions/api.exceptions.js";
import { Type } from "../models/store.model.js";
import typeService from "../services/type.service.js";
import logger from "../utils/logger.js";

class TypeController {
  async create(req, res, next) {
    const { name } = req.body;
    logger.info({ name: name }, "Type creation requested");
    try {
      const type = await typeService.create(name);
      return res.json(type);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
  async getAll(req, res, next) {
    logger.info("Get all types requested");
    try {
      const types = await typeService.getAll();
      return res.json(types);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
}
export default new TypeController();
