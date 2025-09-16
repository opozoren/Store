import Joi from "joi";

const BrandSchema = Joi.object({
  name: Joi.string().required().min(1).max(255).pattern(/\D/).message({
    "string.pattern.base": "Incorrect name",
  }),
});
export default BrandSchema;
