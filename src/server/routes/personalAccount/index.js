import { Router } from "express";
import * as joiSchemas from "./joiSchemas/index.js";
import deleteUserController from "./controllers/deleteUser.js";
import resetUserDataController from "./controllers/resetUserData.js";
import joiSchemaValidator from "../../middleware/joiSchemaValidator.js";

var router = Router({ caseSensitive: true, strict: true });

router.post(
  "/",
  joiSchemaValidator(joiSchemas.resetUserSchema),
  resetUserDataController,
);

router.delete(
  "/",
  joiSchemaValidator(joiSchemas.deleteUserSchema),
  deleteUserController,
);

export default router;
