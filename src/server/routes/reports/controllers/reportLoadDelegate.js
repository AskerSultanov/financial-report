import reportLoadDelegateService from "../services/reportLoadDelegate.js";

var reportLoadDelegateController = async (req, res, next) => {
  var session = req?.session;

  var { callNext, errorText, infoText, reportData, reportLoadingState } =
    await reportLoadDelegateService(req.body, session);

  if (!callNext) {
    await session?.endSession();

    return res.json({ errorText, infoText, reportData });
  }

  req.body.reportLoadingState = reportLoadingState;

  next();
};

export default reportLoadDelegateController;
