import saveReportsService from "../services/saveReports.js";

var saveReportsController = async (req, res) => {
  var session = req?.session;

  var { reportData, errorText, infoText } = await saveReportsService(
    req.body,
    session,
  );

  return res.json({ reportData, errorText, infoText });
};

export default saveReportsController;
