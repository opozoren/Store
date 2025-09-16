import { Device, DeviceInfo } from "../models/store.model.js";

class DeviceRepository {
  async create(name, price, brandId, typeId, filename) {
    try {
      return await Device.create({
        name,
        price,
        brandId,
        typeId,
        img: filename,
      });
    } catch (err) {
      throw err;
    }
  }
  async createDeviceInfo(id, info) {
    info.forEach((i) => {
      DeviceInfo.create({
        title: i.title,
        description: i.description,
        deviceId: id,
      });
    });
  }
  async findFullDeviceInfo(id) {
    return Device.findOne({
      where: { id },
      include: [{ model: DeviceInfo, as: "info" }],
    });
  }
  async getAll() {
    return await Device.findAll();
  }
}
export default new DeviceRepository();
