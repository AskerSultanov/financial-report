import setExtraAmountsToReportService from "../services/setExtraAmountsToReport.js";

var setExtraAmountsToReport = async (req, res, next) => {
  var { data, reportNotFound, errorText } =
    await setExtraAmountsToReportService(req.body);

  if (reportNotFound) {
    errorText = "Отчет не найден";
  }

  return res.json({ data, errorText });
};

export default setExtraAmountsToReport;
