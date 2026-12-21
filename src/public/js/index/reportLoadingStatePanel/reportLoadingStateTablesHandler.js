import doRequest from "../../utils/doRequest.js";
import insertDataToTable from "./insertDataToTable.js";

var reportsQueueTbodyId = "reports-queue-tbody";
var reportsQueueDetailsId = "reports-queue-details";

var abandonedReportsTbodyId = "abandoned-reports-tbody";
var abandonedReportsDetailsId = "abandoned-reports-details";

var reportLoadingStateTablesHandler = (userId) => {
  var reportsQueueTbody = document.getElementById(reportsQueueTbodyId);
  var reportsQueueDetails = document.getElementById(reportsQueueDetailsId);

  var abandonedReportsTbody = document.getElementById(abandonedReportsTbodyId);
  var abandonedReportsDetails = document.getElementById(
    abandonedReportsDetailsId,
  );

  reportsQueueDetails.addEventListener("click", async () => {
    if (reportsQueueDetails.open) {
      resetTable(reportsQueueTbody);

      reportsQueueDetails.open = false;
    } else {
      var url = "/my/loading-state/details/" + userId + "/queue";

      try {
        var res = await doRequest(url);

        if (!res.ok) {
          alert("Не удалось получить данные. Попробуйте еще раз.");
          return;
        }

        var reportsQueue = await res.json();

        insertDataToTable(reportsQueue, reportsQueueTbody);

        reportsQueueDetails.open = true;
      } catch {
        alert("Не удалось получить данные. Попробуйте еще раз.");
      }
    }
  });

  abandonedReportsDetails.addEventListener("click", async () => {
    if (abandonedReportsDetails.open) {
      resetTable(abandonedReportsTbody);

      abandonedReportsDetails.open = false;
    } else {
      var url = "/my/loading-state/details/" + userId + "/abandoned";

      try {
        var res = await doRequest(url);

        if (!res.ok) {
          alert("Не удалось получить данные. Попробуйте еще раз.");
          return;
        }

        var abandonedReports = await res.json();

        insertDataToTable(abandonedReports, abandonedReportsTbody);

        abandonedReportsDetails.open = true;
      } catch {
        alert("Не удалось получить данные. Попробуйте еще раз.");
      }
    }
  });

  function resetTable(table) {
    table.innerHTML = "";
  }
};

export default reportLoadingStateTablesHandler;
