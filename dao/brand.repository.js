import { Brand } from "../models/store.model.js";
import { ApiError } from "../exceptions/api.exceptions.js";

class BrandRepository {
  async create(brand) {
    try {
      return await Brand.create({ name: brand });
    } catch (err) {
      throw err;
    }
  }
  async getAll() {
    try {
      return await Brand.findAll();
    } catch (err) {
      throw err;
    }
  }
}

export default new BrandRepository();
