import checkReportExistsService from "../services/checkReportExists.js";

var checkReportExistsController = async (req, res, next) => {
  var session = req?.session;

  var { reportIsExist, reportIsEmpty } = await checkReportExistsService(
    req.body,
    session,
  );

  if (reportIsEmpty) {
    await session?.endSession();

    return res.json({
      infoText: "Нет данных за отчетный период",
      errorText: "",
      reportData: {},
    });
  }

  if (reportIsExist) {
    await session?.endSession();

    return res.json({
      infoText: "Отчет за данный период уже существует.",
      errorText: "",
      reportData: {},
    });
  }

  next();
};

export default checkReportExistsController;
