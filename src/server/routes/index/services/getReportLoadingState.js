import dbUtils from "../../../database/modelsUtil/index.js";

var { getReportLoadingState } = dbUtils.reportLoadingStateModelUtils;

var session = null;
var populatedFields = ["lastLoadedReport"];

var getReportLoadingStateService = async (userId) => {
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

  return { reportLoadingState: simplifiedReportLoadingState };
};

export default getReportLoadingStateService;
