import { Sequelize } from "sequelize";
export default new Sequelize(process.env.DB_NAME, "postgres", "394543", {
  logging: false,
  dialect: "postgres",
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
});
