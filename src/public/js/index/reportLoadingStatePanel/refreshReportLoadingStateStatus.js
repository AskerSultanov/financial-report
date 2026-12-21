import checkReportInTree from "./checkReportInTree.js";
import resetTableBodyById from "./resetTableBodyById.js";
import sendAbandonedReports from "./sendAbandonedReports.js";
import getReportLoadingState from "./getReportLoadingState.js";
import { insertNewReportToTree } from "../reportTreeBuilder/index.js";
import updateLoadingProgressText from "./updateLoadingProgressText.js";
import removeReportPeriodFromLoadingStateTable from "./removeReportPeriodFromLoadingStateTable.js";
import { disableParentReportLoadingStatePanel } from "./toggleVisibilityOfParentReportLoadingStatePanel.js";

var FIRST_REQUEST_DELAY_MS = 5_000;
var NEXT_REQUEST_DELAY_MS = 5_000;

var abandonedReportsTbodyId = "abandoned-reports-tbody";

var nextRequestDelay = async (isFirstRequest) =>
  new Promise((res) =>
    isFirstRequest
      ? setTimeout(res, FIRST_REQUEST_DELAY_MS)
      : setTimeout(res, NEXT_REQUEST_DELAY_MS),
  );

var delayToAbandonedReportsLoading = async () =>
  new Promise((res) => setTimeout(res, FIRST_REQUEST_DELAY_MS));

var retryAbandonedReportsLoadingMsg =
  "Повторить загрузку отчётов, которые не удалось загрузить";

var refreshReportLoadingStateStatus = async (userId) => {
  var isFirstRequest = true;

  while (true) {
    await nextRequestDelay(isFirstRequest);

    isFirstRequest = false;

    var { reportLoadingState } = await getReportLoadingState(userId);

    if (!reportLoadingState) {
      continue;
    }

    var {
      lastLoadedReport,
      loadingInProgress,
      abandonedReportQty,
      isReportLoadingIsStopped,
    } = reportLoadingState;

    await updateLoadingProgressText(reportLoadingState);

    if (isReportLoadingIsStopped) {
      continue;
    }

    if (lastLoadedReport?.reportId) {
      var reportIsNotInTree = checkReportInTree(lastLoadedReport.reportId);

      if (reportIsNotInTree) {
        insertNewReportToTree(lastLoadedReport);
      }

      removeReportPeriodFromLoadingStateTable(lastLoadedReport.dateFrom);
    }

    if (!loadingInProgress) {
      if (abandonedReportQty) {
        var needToResumeLoading = confirm(retryAbandonedReportsLoadingMsg);

        var success = await sendAbandonedReports(userId, needToResumeLoading);

        if (success) {
          resetTableBodyById(abandonedReportsTbodyId);

          if (needToResumeLoading) {
            await delayToAbandonedReportsLoading();
          } else {
            disableParentReportLoadingStatePanel();
            break;
          }
        } else {
          var errMsg;

          if (needToResumeLoading) {
            errMsg =
              "Произошла ошибка при попытке загрузить отчёты. Попробуйте еще раз.";
          } else {
            errMsg =
              "Произошла ошибка при попытке избавиться от незагруженных отчётов. Попробуйте еще раз.";
          }

          alert(errMsg);
        }
      } else {
        disableParentReportLoadingStatePanel();
        break;
      }
    }
  }

  return { loadingCompleted: true };
};

export default refreshReportLoadingStateStatus;
