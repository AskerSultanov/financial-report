import sendAbandonedReports from "./sendAbandonedReports.js";
import showReportLoadingStatePanel from "./showReportLoadingStatePanel.js";

var panelContent = `
<div id="loading-state-header">
  <div id="loading-state-progress-info">Не удалось загрузить некоторые отчетные периоды.
                                         Попытаться загрузить их слова?</div>
</div>
<div id="loading-state-try-abandoned">
<button id="resume-abandoned-reports-loading">Да</button>
<button id="reset-abandoned-reports">Нет</button></div>
<div id="report-loading-state-progress-details">
    <details id="abandoned-reports-details">
      <summary>Посмотреть отчетные периоды</summary>
      <table>
        <thead>
          <tr>
            <th>период отчета</th>
          </tr>
        </thead>
        <tbody id="abandoned-reports-tbody">
        </tbody>
      </table>
    </details>
</div>
`;

var reportLoadingStatePanelContainer = document.getElementById(
  "report-loading-state-panel",
);

var showReportLoadingStatePanelToAbandoned = (userId) => {
  reportLoadingStatePanelContainer.innerHTML = panelContent;

  var resumeAbandonedReportsLoadingBtn = document.getElementById(
    "resume-abandoned-reports-loading",
  );

  var resetAbandonedReportsBtn = document.getElementById(
    "reset-abandoned-reports",
  );

  resumeAbandonedReportsLoadingBtn.onclick = async () => {
    var success = await sendAbandonedReports(userId, true);

    if (success) {
      reportLoadingStatePanelContainer.innerHTML = "";
      showReportLoadingStatePanel();
    }
  };

  resetAbandonedReportsBtn.onclick = async () => {
    var success = await sendAbandonedReports(userId, false);

    if (success) {
    }
  };
};

export default showReportLoadingStatePanelToAbandoned;
