import { errorLogger } from "../../../../logger.js";
import dbUtils from "../../../database/modelsUtil/index.js";

var { prependToReportsQueue } = dbUtils.reportLoadingStateModelUtils;

var checkReportsLoadingProgressService = async (data, session) => {
  var { userId, dateFrom, dateTo, reportLoadingState } = data;

  if (reportLoadingState.loadingInProgress) {
    try {
      await prependToReportsQueue(userId, dateFrom, dateTo, session);

      await session.commitTransaction();
    } catch (err) {
      errorLogger.error({ userId, err });

      await session.abortTransaction();

      return {
        loadingInProgress: false,
        errorText:
          "Произошла ошибка при попытке добавить отчетный период в очередь загрузок.\nПопробуйте еще раз.",
      };
    } finally {
      if (session) {
        await session?.endSession();
      }
    }
  }

  return {
    errorText: "",
    loadingInProgress: reportLoadingState.loadingInProgress,
  };
};

export default checkReportsLoadingProgressService;
