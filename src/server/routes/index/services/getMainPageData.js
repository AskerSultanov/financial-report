import dbUtils from "../../../database/modelsUtil/index.js";

var { getBasicReportsData } = dbUtils.basicReportsDataModelUtils;
var { getReportLoadingState } = dbUtils.reportLoadingStateModelUtils;

var session = null;
var populatedFields = ["reportsQueue", "abandonedReports"];

var getMainPageDataService = async (userId) => {
  var { basicReportData } = await getBasicReportsData(userId);

  var { reportLoadingState } = await getReportLoadingState(
    userId,
    session,
    populatedFields,
  );

  var {
    reportsQueue,
    queueCapacity,
    abandonedReports,
    lastLoadedReport,
    loadingInProgress,
    loadingStopReason,
    loadedReportsCount,
    isReportLoadingIsStopped,
  } = reportLoadingState;

  var simplifiedReportLoadingState = {};

  simplifiedReportLoadingState.queueCapacity = queueCapacity;
  simplifiedReportLoadingState.queueLength = reportsQueue.length;
  simplifiedReportLoadingState.lastLoadedReport = lastLoadedReport;
  simplifiedReportLoadingState.loadingInProgress = loadingInProgress;
  simplifiedReportLoadingState.loadingStopReason = loadingStopReason;
  simplifiedReportLoadingState.loadedReportsCount = loadedReportsCount;
  simplifiedReportLoadingState.abandonedReportQty = abandonedReports.length;

  simplifiedReportLoadingState.isReportLoadingIsStopped =
    isReportLoadingIsStopped;

  if (!basicReportData.length) {
    return {
      basicReportData: [],
      reportLoadingState: simplifiedReportLoadingState,
    };
  }

  return {
    basicReportData,
    reportLoadingState: simplifiedReportLoadingState,
  };
};

export default getMainPageDataService;
