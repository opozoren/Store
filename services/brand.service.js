import brandRepository from "../dao/brand.repository.js";
import logger from "../utils/logger.js";

class BrandService {
  async create(brand) {
    try {
      const createdBrand = await brandRepository.create(brand);
      logger.info({ brand: createdBrand }, "Successfuly create brand");
      return createdBrand;
    } catch (err) {
      logger.warn("Brand creation failed");
      throw err;
    }
  }
  async getAll() {
    try {
      const brands = await brandRepository.getAll();
      logger.info({ count: brands.length }, "Successfully get brands");
      return brands;
    } catch (err) {
      logger.warn("Get all brands failed");
      throw err;
    }
  }
}
export default new BrandService();
