import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";

const User = sequelize.define("user", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: "user" },
});
const Device = sequelize.define("device", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  price: { type: DataTypes.INTEGER, unique: false, allowNull: false },
  rating: { type: DataTypes.INTEGER },
  img: { type: DataTypes.STRING },
});
const Type = sequelize.define("type", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
});
const Basket = sequelize.define("basket", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});
const Brand = sequelize.define("brand", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
});
const DeviceInfo = sequelize.define("deviceInfo", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.STRING, allowNull: false },
});
const BasketDevice = sequelize.define("basket_device", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});
const Rating = sequelize.define("rating", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  rate: { type: DataTypes.INTEGER, allowNull: false },
});
const TypeBrand = sequelize.define("type_brand", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});

User.hasOne(Basket);
Basket.belongsTo(User);

User.hasMany(Rating);
Rating.belongsTo(User);

Device.hasMany(Rating);
Rating.belongsTo(Device);

Device.hasMany(Rating);
Rating.belongsTo(Device);

Type.hasMany(Device);
Device.belongsTo(Type);

Device.hasMany(DeviceInfo, { as: "info" });
DeviceInfo.belongsTo(Device);

Brand.hasMany(Device);
Device.belongsTo(Brand);

Type.belongsToMany(Brand, { through: TypeBrand });
Brand.belongsToMany(Type, { through: TypeBrand });

Basket.belongsToMany(Device, { through: BasketDevice });
Device.belongsToMany(Basket, { through: BasketDevice });

export {
  User,
  Basket,
  BasketDevice,
  Type,
  DeviceInfo,
  TypeBrand,
  Rating,
  Brand,
  Device,
};
export default {
  User,
  Basket,
  BasketDevice,
  Type,
  DeviceInfo,
  TypeBrand,
  Rating,
  Brand,
  Device,
};
