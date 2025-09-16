import express from "express";
import { config } from "dotenv";
import sequelize from "./config/db.js";
import router from "./routes/index.js";
import cors from "cors";
import fileUpload from "express-fileupload";
import errorHandler from "./middlewares/error.middleware.js";
import path from "path";
import logger from "./utils/logger.js";
config();

const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve("static")));
app.use(fileUpload({}));
app.use("/api", router);
app.use(errorHandler);
const start = async () => {
  try {
    await sequelize.authenticate();
    logger.info("Authentication successful!");
    // await sequelize.sync({alter:true});
    console.log(process.env.LOGGER_LEVEL)
    app.listen(PORT, () => {
      console.log("Server running on port: " + PORT);
    });
  } catch (err) {
    logger.fatal("Cannot connect to the server or database");
    console.log("Error:" + err.message);
  }
};
start();
