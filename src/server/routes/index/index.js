import { Router } from "express";
import logoutController from "./controllers/logout.js";
import getMainPageController from "./controllers/getMainPage.js";
import getMainPageDataController from "./controllers/getMainPageData.js";
import getReportLoadingStateDetailsController from "./controllers/getReportLoadingStateDetails.js";

import * as joiSchemas from "./joiSchemas/index.js";
import joiSchemaValidator from "../../middleware/joiSchemaValidator.js";
import getReportLoadingStateController from "./controllers/getReportLoadingState.js";

var needToValidateReqParams = true;

var router = Router({ caseSensitive: true, strict: true });

router.get("/", getMainPageController);

router.post("/logout", logoutController);

router.get(
  "/api/:userId",
  joiSchemaValidator(joiSchemas.getMainPageDataSchema, needToValidateReqParams),
  getMainPageDataController,
);

router.get(
  "/loading-state/:userId/",
  joiSchemaValidator(
    joiSchemas.getReportLoadingStateSchema,
    needToValidateReqParams,
  ),
  getReportLoadingStateController,
);

router.get(
  "/loading-state/details/:userId/:key",
  joiSchemaValidator(
    joiSchemas.getReportLoadingStateDetailsSchema,
    needToValidateReqParams,
  ),
  getReportLoadingStateDetailsController,
);

export default router;
