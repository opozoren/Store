import Joi from "joi"
const image_extentions = ['jpg','png','jpeg']
const DeviceSchema = Joi.object({
    name: Joi.string().required().min(1).max(255).alphanum(),
    price: Joi.number().min(1),
    brandId:  Joi.number().min(1).required(),
    typeId: Joi.number().min(1).required(),
    img: Joi.object({
        mimetype: Joi.string().required().regex(new RegExp(`\\.${image_extentions.join('|')}`)),
        size: Joi.number().max(100000000)
    }),
    info: Joi.string().min(1)
   
})
export default DeviceSchema;