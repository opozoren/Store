import TypeRepository from "../dao/type.repository.js";
import logger from "../utils/logger.js";

class TypeService {
  async create(type) {
    try {
      const createdType = await TypeRepository.create(type);
      logger.info({ type: createdType }, "Creating type success");
    } catch (err) {
      logger.warn("Type creating failed");
      throw err;
    }
  }
  async getAll() {
    try {
      const types = await TypeRepository.getAll();
      logger.info({ count: types.length }, "Successfully get types");
      return types;
    } catch (err) {
      logger.info("Getting all types failed");
      throw err;
    }
  }
}
export default new TypeService();
