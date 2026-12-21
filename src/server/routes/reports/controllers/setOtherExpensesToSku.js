import setOtherExpensesToSkuService from "../services/setOtherExpensesToSku.js";

var setOtherExpensesToSkuController = async (req, res, next) => {
  var { reportNotFound, otherExpensesIsEqual, updatedSkuData, errorText } =
    await setOtherExpensesToSkuService(req.body);

  if (reportNotFound) {
    return res.sendStatus(404);
  }

  if (otherExpensesIsEqual) {
    return res.sendStatus(409);
  }

  if (errorText) {
    return res.status(304).json({ errorText });
  }

  return res.json({ updatedSkuData });
};

export default setOtherExpensesToSkuController;
