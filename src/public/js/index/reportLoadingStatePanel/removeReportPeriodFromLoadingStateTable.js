var removeReportPeriodFromLoadingStateTable = (dateFrom) => {
  var reportPeriodFromLoadingStateTable = document.getElementById(dateFrom);

  if (reportPeriodFromLoadingStateTable) {
    reportPeriodFromLoadingStateTable.remove();
  }
};

export default removeReportPeriodFromLoadingStateTable;
