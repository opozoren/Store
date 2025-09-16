import { ApiError } from "../exceptions/api.exceptions.js";
import bcrypt from "bcrypt";
import { Basket, User } from "../models/store.model.js";
import jwt from "jsonwebtoken";
class UserController {
  async registration(req, res, next) {}
  async login(req, res, next) {
    const { email, password } = req.body;
    const user = await User.findOne({
      where: { email },
    });
    if (!user) {
      return next(ApiError.badRequest("Incorrect email or password"));
    }
    let compare = bcrypt.compareSync(password, user.password);
  }
  async authenticate(req, res, next) {
    const { id } = req.query;
    if (!id) {
      next(ApiError.badRequest("Brow"));
    }
  }
}
export default new UserController();
