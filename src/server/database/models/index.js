import { dbClient } from "../index.js";
import skuSchema from "../schemas/skus.js";
import userSchema from "../schemas/users.js";
import goodsSchema from "../schemas/goods.js";
import tokenSchema from "../schemas/token.js";
import taxSettingSchema from "../schemas/taxSetting.js";
import basicReportDataSchema from "../schemas/basicReportData.js";
import reportLoadingStateSchema from "../schemas/reportLoadingState.js";
import weeklyPricesAndDiscountsSchema from "../schemas/weeklyPricesAndDiscounts.js";

// import lastLoadedReportSchema from "../schemas/lastLoadedReport.js";
// import emptyReportPeriodsItemSchema from "../schemas/emptyReportPeriods.js";
// import reportPeriodsQueueItemSchema from "../schemas/reportPeriodsQueue.js";

var skuModel = dbClient.model("Sku", skuSchema);
var userModel = dbClient.model("User", userSchema);
var goodsModel = dbClient.model("Goods", goodsSchema);
var tokenModel = dbClient.model("Token", tokenSchema);
var taxSettingModel = dbClient.model("Tax_setting", taxSettingSchema);

var reportLoadingStateModel = dbClient.model(
  "Report_Loading_State",
  reportLoadingStateSchema,
);

var basicReportDataModel = dbClient.model(
  "Basic_reports_data",
  basicReportDataSchema,
  "basic_reports_data",
);

var weeklyPricesAndDiscountsModel = dbClient.model(
  "Weekly_prices_and_discounts",
  weeklyPricesAndDiscountsSchema,
);

// var reportPeriodsQueueModel = dbClient.model(
//   "Report_periods_queue",
//   reportPeriodsQueueItemSchema,
//   "Report_periods_queue",
// );

// var abandonedReportPeriodsModel = dbClient.model(
//   "Abandoned_report_periods",
//   reportPeriodsQueueItemSchema,
//   "Abandoned_report_periods",
// );

// var emptyReportPeriodsModel = dbClient.model(
//   "Empty_report_periods",
//   emptyReportPeriodsItemSchema,
//   "Empty_report_periods",
// );

// var lastLoadedReportsModel = dbClient.model(
//   "Last_loaded_reports",
//   lastLoadedReportSchema,
//   "Last_loaded_reports",
// );

export {
  skuModel,
  userModel,
  goodsModel,
  tokenModel,
  taxSettingModel,
  basicReportDataModel,
  reportLoadingStateModel,
  weeklyPricesAndDiscountsModel,
  // lastLoadedReportsModel,
  // emptyReportPeriodsModel,
  // reportPeriodsQueueModel,
  // abandonedReportPeriodsModel,
};
