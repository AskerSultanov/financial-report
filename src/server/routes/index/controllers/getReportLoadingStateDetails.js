import dbUtils from "../../../database/modelsUtil/index.js";

var { getReportsQueue, getAbandonedReports } =
  dbUtils.reportLoadingStateModelUtils;

var getReportLoadingStateDetailsController = async (req, res) => {
  var { userId, key } = req.params;

  switch (key) {
    case "queue":
      var { reportsQueue } = await getReportsQueue(userId);
      res.json(reportsQueue);

      break;

    case "abandoned":
      var { abandonedReports } = await getAbandonedReports(userId);
      res.json(abandonedReports);

      break;

    default:
      return res.sendStatus(400);
  }
};

export default getReportLoadingStateDetailsController;
