import { config } from "dotenv";
import fileService from "../services/file.service.js";

import { join } from "path";
import pino from "pino";
config();
const __dirname = fileService.getCurrentDirname();
const transport = pino.transport({
  targets: [
    {
      target: "pino-pretty",
      destination: 1,
      options: {
        colorize: true,
        translateTime: "HH:MM:ss yyyy",
        append: false
      },
      level: process.env.LOGGER_LEVEL || 'info'
    },
    {
      target: "pino/file",
      options: {
        destination: join(__dirname, "..", "app.log"),
      },
       level: process.env.LOGGER_LEVEL || 'info'
    },
  ],
});
const logger = pino(
  {
    level: process.env.LOGGER_LEVEL || "info",
    formatters: {
      bindings: (bindings) => {
        return {
          pid: bindings.pid,
        };
      },
    },
  },
  transport
);

export default logger;
