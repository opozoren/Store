import { Type } from "../models/store.model.js";

class TypeRepository {
  async create(type) {
    try {
      return await Type.create({ name: type });
    } catch (err) {
      throw err;
    }
  }
  async getAll() {
    try {
      return await Type.findAll();
    } catch (err) {
      throw err;
    }
  }
}
export default new TypeRepository();
