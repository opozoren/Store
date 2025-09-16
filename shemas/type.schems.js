import Joi from "joi";

const TypeSchema = Joi.object({
  name: Joi.string().required().min(1).max(255).pattern(/\D/),
});
export default TypeSchema;
