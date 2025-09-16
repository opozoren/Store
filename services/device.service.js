import { ApiError } from "../exceptions/api.exceptions.js";
import deviceRepository from "../dao/device.repository.js";
import { v4 } from "uuid";
import path from "path";
import fileService from "./file.service.js";
import logger from "../utils/logger.js";
class DeviceService {
  async create(deviceData, img) {
    try {
      const { name, price, brandId, typeId, info } = deviceData;
      const filename = fileService.saveFile(img);
      logger.debug(
        { name, price, brandId, typeId, info, filename },
        "Full device data"
      );
      const createdDevice = await deviceRepository.create(
        name,
        price,
        brandId,
        typeId,
        filename
      );
      logger.info({ createdDevice }, "Creating device success");
      if (info) {
        logger.info({ info }, "Info is not null");
        await deviceRepository.createDeviceInfo(createdDevice.id, info);
      }
      return await deviceRepository.findFullDeviceInfo(createdDevice.id);
    } catch (err) {
      logger.warn("Error create device");
      throw err;
    }
  }
  async getById(id) {
    try {
      const device = await deviceRepository.findFullDeviceInfo(id);
      logger.info({ device }, "Get device success");
    } catch (err) {
      logger.warn({ id }, "Error getUser by id");
      throw err;
    }
  }
  async getAll() {
    try {
      const devices = await deviceRepository.getAll();
      logger.debug({ devices }, "Get all devices success");
      return devices;
    } catch (err) {
      logger.warn({ err: err.message }, "Error get all devices");
      throw err;
    }
  }
}
export default new DeviceService();
