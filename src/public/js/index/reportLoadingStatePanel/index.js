import getReportLoadingState from "./getReportLoadingState.js";
import updateLoadingProgressText from "./updateLoadingProgressText.js";
import showReportLoadingStatePanel from "./showReportLoadingStatePanel.js";
import refreshReportLoadingStateStatus from "./refreshReportLoadingStateStatus.js";
import reportLoadingStateTablesHandler from "./reportLoadingStateTablesHandler.js";
import showReportLoadingStatePanelToAbandoned from "./showReportLoadingStatePanelToAbandoned.js";
import { enableParentReportLoadingStatePanel } from "./toggleVisibilityOfParentReportLoadingStatePanel.js";

var nextRequestDelay = 5000;
var builderWasCalled = false;

var reportLoadingStatePanelBuilder = async (
  userId,
  reportLoadingState,
  isMainPageLoad,
) => {
  if (!builderWasCalled) {
    builderWasCalled = true;

    if (!isMainPageLoad) {
      await new Promise((resolve) => {
        var timerId = setInterval(async () => {
          reportLoadingState = (await getReportLoadingState(userId))
            .reportLoadingState;

          if (reportLoadingState?.loadingInProgress) {
            clearInterval(timerId);
            resolve();
          }
        }, nextRequestDelay);
      });
    }

    if (reportLoadingState?.loadingInProgress) {
      enableParentReportLoadingStatePanel();
      showReportLoadingStatePanel();
      await updateLoadingProgressText(reportLoadingState);

      reportLoadingStateTablesHandler(userId);

      var { loadingCompleted } = await refreshReportLoadingStateStatus(userId);

      if (loadingCompleted) {
        builderWasCalled = false;
      }

      return;
    }

    if (reportLoadingState.abandonedReportQty) {
      console.log("a");

      enableParentReportLoadingStatePanel();
      showReportLoadingStatePanelToAbandoned(userId);

      return;
    }

    builderWasCalled = false;
  }
};

export default reportLoadingStatePanelBuilder;
