import { dbClient } from "../../../database/index.js";
import checkTokenExistService from "../services/checkTokenExist.js";

var tokenMissingMsg = "Отсутствует токен личного кабинета WB";
var tokenExpiryMsg = "Истек срок действия токена личного кабинета WB";

var fiveMinInMs = 300_000;
var defaultTransactionOptions = { maxTimeMs: fiveMinInMs };

var checkTokenExistsController = async (req, res, next) => {
  var session = await dbClient.startSession({ defaultTransactionOptions });

  session.startTransaction();

  var { userId, requiredTokenType } = req.body;

  var { isExpired, tokenIsMissing, token } = await checkTokenExistService(
    userId,
    requiredTokenType,
    session,
  );

  if (isExpired) {
    await session?.endSession();

    return res.json({ errorText: tokenExpiryMsg });
  }

  if (tokenIsMissing) {
    await session?.endSession();

    var errorText;

    if (requiredTokenType === "read") {
      errorText = tokenMissingMsg + "\nТип токена: Только чтение";
    } else {
      errorText = tokenMissingMsg + "\nТип токена: Чтение и запись";
    }

    return res.json({ errorText });
  }

  req.session = session;
  req.body.wbtoken = token;

  next();
};

export default checkTokenExistsController;
