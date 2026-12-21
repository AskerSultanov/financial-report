import checkReportsLoadingProgressService from "../services/checkReportsLoadingProgress.js";

var checkReportsLoadingProgressController = async (req, res, next) => {
  var session = req?.session;

  var { loadingInProgress, errorText } =
    await checkReportsLoadingProgressService(req.body, session);

  if (errorText) {
    return res.json({
      errorText,
      infoText: "",
      reportData: {},
    });
  }

  if (loadingInProgress) {
    return res.json({
      errorText: "",
      reportData: {},
      infoText: "Отчет скоро будет добавлен.",
    });
  }

  next();
};

export default checkReportsLoadingProgressController;
