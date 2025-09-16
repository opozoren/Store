import { Device, DeviceInfo } from "../models/store.model.js";
import { ApiError } from "../exceptions/api.exceptions.js";
import deviceService from "../services/device.service.js";
import logger from "../utils/logger.js";
class DeviceController {
  async create(req, res, next) {
    logger.info({ device: req.body }, "Create device requested");
    try {
      const { img } = req.files;
      const device = await deviceService.create(req.body, img);
      return res.json(device);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
  async getAll(req, res, next) {
    try {
      const devices = await deviceService.getAll();
      return res.json(devices);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
  async getById(req, res, next) {
    try {
      const { id } = req.params;
      logger.info({ id: id }, "Getting device requested");
      const device = await deviceService.getById(id);
      return res.json(device);
    } catch (err) {
      return next(ApiError.badRequest(err.message));
    }
  }
}
export default new DeviceController();
