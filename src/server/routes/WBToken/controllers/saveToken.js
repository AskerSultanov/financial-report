import saveTokenService from "../services/saveToken.js";

var saveTokenController = async (req, res, next) => {
  var { userId, token, tokenPayload, type, categories } = req.body;

  var { isEqualToken, tokenDetails, errorText } = await saveTokenService(
    userId,
    token,
    tokenPayload,
    type,
    categories,
  );

  if (isEqualToken) {
    return res.sendStatus(409);
  }

  if (errorText) {
    return res.status(304).json({ errorText });
  }

  res.json({ tokenDetails });

  next();
};

export default saveTokenController;
