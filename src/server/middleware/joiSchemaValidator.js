var joiSchemaValidator =
  (schema, needToValidateReqParams = false) =>
  (req, res, next) => {
    var schemaKeys = schema.describe().keys;
    var keyUserIdExist = schemaKeys.hasOwnProperty("userId");

    if (keyUserIdExist) {
      var role = req.payload.role;
      var userIdFromJWTToken = req.payload.userId;
      var userIdFromRequest = req.body?.userId || req.params?.userId;

      if (userIdFromRequest !== userIdFromJWTToken && role === "user") {
        return res.sendStatus(401);
      }
    }

    var error;

    if (needToValidateReqParams) {
      if (!req.params) {
        return res.sendStatus(400);
      }
      error = schema.validate(req.params).error;
    } else {
      if (!req.body) {
        return res.sendStatus(400);
      }
      error = schema.validate(req.body).error;
    }

    if (error) {
      console.error("JOI_SCHEMA_VALIDATION_ERROR", "\n", error);
      return res.sendStatus(400);
    }

    next();
  };

export default joiSchemaValidator;
