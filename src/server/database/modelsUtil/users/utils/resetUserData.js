import { dbClient } from "../../../index.js";
import * as models from "../../../models/index.js";
import killSessions from "../../../killSessions.js";
import { errorLogger } from "../../../../../logger.js";

var defaultReportLoadingState = {
  queueCapacity: 0,
  reportsQueue: [],
  abandonedReports: [],
  loadedReportsCount: 0,
  loadingStopReason: "",
  emptyReportPeriods: [],
  lastLoadedReport: null,
  loadingInProgress: false,
  lastReportRequestTimestamp: 0,
  isReportLoadingIsStopped: false,
};

var resetUserData = async (userId) => {
  var success = true;
  // await killSessions(dbClient)

  var session = await dbClient.startSession();

  try {
    await session.withTransaction(async () => {
      var options = { session };
      var userFilter = { userId };

      await models.skuModel.deleteMany(userFilter, options);

      await models.basicReportDataModel.deleteMany(userFilter, options);

      await models.taxSettingModel.deleteMany(userFilter, options);

      await models.goodsModel.updateOne(
        userFilter,
        { $set: { listGoods: [] } },
        options,
      );

      await models.weeklyPricesAndDiscountsModel.updateOne(
        userFilter,
        { $set: { weeklyPricesAndDiscounts: [] } },
        options,
      );

      await models.emptyReportPeriodsModel.deleteMany(userFilter, options);

      await models.abandonedReportPeriodsModel.deleteMany(userFilter, options);

      await models.reportPeriodsQueueModel.deleteMany(userFilter, options);

      await models.lastLoadedReportsModel.deleteOne(userFilter, options);

      await models.reportLoadingStateModel.updateOne(
        userFilter,
        { $set: defaultReportLoadingState },
        options,
      );
    });
  } catch (err) {
    errorLogger.fatal({ userId, err });
    success = false;
  } finally {
    await session?.endSession();
  }

  return { success };
};

export default resetUserData;
