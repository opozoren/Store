import { v4 } from "uuid";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import logger from "../utils/logger.js";

class FileService {
  saveFile(file) {
    let filename = v4() + ".jpg";
    const filepath = path.resolve("static", filename);
    file.mv(filepath);
    logger.debug({ filename, filepath }, "File saved");
    return filename;
  }
  getCurrentDirname() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    return __dirname;
  }
}
export default new FileService();
