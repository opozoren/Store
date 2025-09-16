import { ApiError } from "../exceptions/api.exceptions.js";
import logger from "../utils/logger.js";

export default function handler(err, req, res, next) {
  if (err instanceof ApiError) {
    logger.warn({ error: err.message }, "Catch ApiError");
    return res.status(err.status).json({
      message: err.message,
    });
  }
  logger.warn("Catch Another error" + err.message);
  return res.status(500).json({
    message: err.message,
  });
}
