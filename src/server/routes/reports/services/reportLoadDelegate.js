import { errorLogger } from "../../../../logger.js";
import dbUtils from "../../../database/modelsUtil/index.js";
import isLastRequestTooRecent from "./utils/different/isLastRequestTooRecent.js";
import sendReportPeriodsToReportLoader from "./utils/different/sendReportPeriodsToReportLoader.js";

var { getReportLoadingState } = dbUtils.reportLoadingStateModelUtils;

var reportLoadDelegateService = async (data, session) => {
  var { userId, needToLoadAllReports, isPeriodWithinSameWeek } = data;

  if (!isPeriodWithinSameWeek || needToLoadAllReports) {
    try {
      await sendReportPeriodsToReportLoader(data);
      return {
        infoText:
          "Загрузка отчётов началась. Они будут отображаться по мере их добавления",
        errorText: "",
        reportData: {},
        callNext: false,
        reportLoadingState: {},
      };
    } catch (err) {
      errorLogger.warn({ userId, err });

      return {
        errorText:
          "Не удалось загрузить отчёты за выбранный период.\nВременно доступна загрузка отчётов по одному",
        infoText: "",
        reportData: {},
        callNext: false,
        reportLoadingState: {},
      };
    }
  }

  var { reportLoadingState } = await getReportLoadingState(userId, session);

  var { lastReportRequestTimestamp } = reportLoadingState;

  var { needToDelay } = isLastRequestTooRecent(lastReportRequestTimestamp);

  if (needToDelay) {
    try {
      await sendReportPeriodsToReportLoader(data);

      return {
        infoText: "Отчет скоро будет добавлен.",
        errorText: "",
        reportData: {},
        callNext: false,
        reportLoadingState: {},
      };
    } catch (err) {
      errorLogger.warn({ userId, err });

      return {
        reportLoadingState,
        errorText:
          "Не удалось загрузить отчёт за выбранный период.\nПопробуйте повторить еще раз.",
        infoText: "",
        reportData: {},
        callNext: false,
      };
    }
  }

  return {
    errorText: "",
    infoText: "",
    reportData: {},
    callNext: true,
    reportLoadingState,
  };
};

export default reportLoadDelegateService;
