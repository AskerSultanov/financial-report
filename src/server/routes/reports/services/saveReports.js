import wbapi from "./utils/WBAPI/index.js";
import { errorLogger } from "../../../../logger.js";
import getNextMonday from "./utils/different/getNextMonday.js";
import reportsProcessing from "./utils/different/reportsProcessing.js";
import isWeeklyFinancialReportNotYetAvailable from "./utils/different/isWeeklyFinancialReportNotYetAvailable.js";

var isReportFromFile = false;

var saveReportsService = async (data, session) => {
  var { userId, dateFrom, dateTo, wbtoken } = data;

  var reports = await wbapi.getReports(userId, dateFrom, dateTo, wbtoken);

  if (!reports.weeklyFinancialReport.length) {
    return {
      infoText: "Нет данных за отчетный период",
      reportData: {},
      errorText: "",
    };
  }

  var { nextMonday } = getNextMonday(dateFrom);
  var currentDate = new Date().toISOString().slice(0, 10);

  var isEqual = nextMonday === currentDate;

  if (isEqual && isWeeklyFinancialReportNotYetAvailable(reports)) {
    return {
      reportData: {},
      errorText: "",
      infoText: "Отчет за выбранный период еще не готов.\nПопробуйте позже.",
    };
  }

  try {
    var { reportData, reportPeriodIsEmpty } = await reportsProcessing(
      userId,
      dateFrom,
      dateTo,
      session,
      reports,
      isReportFromFile,
    );

    var infoText = "";

    if (reportPeriodIsEmpty) {
      infoText = "Нет данных за отчетный период";
    }

    await session.commitTransaction();

    return {
      reportData,
      infoText,
      errorText: "",
    };
  } catch (err) {
    errorLogger.error({ userId, err });

    await session.abortTransaction();

    return {
      reportData: {},
      infoText: "",
      errorText:
        "Произошла ошибка при попытке создать отчет.\nПопробуйте еще раз через минуту.",
    };
  } finally {
    await session?.endSession();
  }
};

export default saveReportsService;
