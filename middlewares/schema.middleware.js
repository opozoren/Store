import { ApiError } from "../exceptions/api.exceptions.js";
import logger from "../utils/logger.js";

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    logger.info("Object doesnt match schema");
    return next(ApiError.IncorrectData(error.message));
  }
  next();
};

export default validate;
