var queueCapacityBeforeZeroed = 0;
var stoppedLoadingText = "остановлена";

var getLoadingProgressText = (loadingInProgress) =>
  loadingInProgress ? "активна" : "закончена";

var delay = async () => new Promise((res) => setTimeout(res, 3000));

var reasonsMap = {
  tokenIsExpired: "токен просрочен",
  isTokenMissing: "отсутствие токена",
};

var updateLoadingProgressText = async (loadingState) => {
  var progressInfoText;

  var loadingStateProgressInfoElem = document.getElementById(
    "loading-state-progress-info",
  );
  var loadingStateProgressStatusElem = document.getElementById(
    "loading-state-progress-status",
  );

  var loadingStopReasonElem = document.getElementById("loading-stop-reason");

  var {
    queueLength,
    queueCapacity,
    loadingStopReason,
    loadingInProgress,
    abandonedReportQty,
    loadedReportsCount,
    isReportLoadingIsStopped,
  } = loadingState;

  var numberOfSavedReports =
    queueCapacity - loadedReportsCount - abandonedReportQty;

  var progressStatusText = getLoadingProgressText(loadingInProgress);

  if (isReportLoadingIsStopped) {
    loadedReportsCountBeforeStopping = loadedReportsCount;

    if (!loadingStopReasonElem) {
      loadingStopReasonElem = document.createElement("div");
      loadingStopReasonElem.id = "loading-stop-reason";
    }

    var reasonMsg = reasonsMap[loadingStopReason];

    loadingStopReasonElem.textContent = `Причина: ${reasonMsg}`;

    loadingStateProgressStatusElem.textContent = `Загрузка: ${stoppedLoadingText}\n`;

    loadingStateProgressStatusElem.insertAdjacentElement(
      "afterend",
      loadingStopReasonElem,
    );
  } else {
    loadingStopReasonElem?.remove();

    loadingStateProgressStatusElem.textContent = `Загрузка: ${progressStatusText}`;
  }

  if (queueLength === 0) {
    if (numberOfSavedReports === 0) {
      progressInfoText = `Загружено: ${loadedReportsCount} / ${queueCapacityBeforeZeroed}`;
      loadingStateProgressInfoElem.textContent = progressInfoText;

      await delay();
    } else {
      progressInfoText = `Загружено: ${loadedReportsCount} / ${queueCapacityBeforeZeroed}`;
      loadingStateProgressInfoElem.textContent = progressInfoText;
    }

    queueCapacityBeforeZeroed = 0;
  } else if (queueLength === 1) {
    queueCapacityBeforeZeroed = queueCapacity;

    progressInfoText = `Загружено: ${loadedReportsCount} / ${queueCapacity}`;
    loadingStateProgressInfoElem.textContent = progressInfoText;
  } else {
    progressInfoText = `Загружено: ${loadedReportsCount} / ${queueCapacity}`;
    loadingStateProgressInfoElem.textContent = progressInfoText;
  }
};

export default updateLoadingProgressText;
