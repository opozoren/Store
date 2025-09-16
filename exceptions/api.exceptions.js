export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.message = message;
    this.status = status;
  }
  static badRequest(message) {
    return new ApiError(400, message);
  }
  static notFound(message) {
    return new ApiError(404, message);
  }
  static internalError(message) {
    return new ApiError(500, message);
  }
  static forbidden(message) {
    return new ApiError(403, message);
  }
  static IncorrectData(message) {
    return new ApiError(555, message);
  }
}
