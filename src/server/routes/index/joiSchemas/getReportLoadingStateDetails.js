import Joi from "joi";

var schema = Joi.object({
  userId: Joi.string().uuid().required(),
  key: Joi.string().valid("queue", "abandoned"),
});

export default schema;
