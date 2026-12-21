import dbUtils from "../../../database/modelsUtil/index.js";

var { checkReportExistByDate } = dbUtils.basicReportsDataModelUtils;

var checkReportExistsService = async (data, session) => {
  var { userId, dateFrom, reportLoadingState } = data;

  if (reportLoadingState.emptyReportPeriods.length) {
    await reportLoadingState.populate("emptyReportPeriods");

    var { emptyReportPeriods } = reportLoadingState;

    var reportPeriodExistInEmptyPeriods = emptyReportPeriods.find(
      (item) => item.dateFrom === dateFrom,
    );

    if (reportPeriodExistInEmptyPeriods) {
      return { reportIsEmpty: true, reportIsExist: false };
    }
  }

  var report = await checkReportExistByDate(userId, dateFrom, session);

  if (report) {
    return { reportIsEmpty: false, reportIsExist: true };
  }

  return { reportIsEmpty: false, reportIsExist: false };
};

export default checkReportExistsService;
