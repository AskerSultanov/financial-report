import { dbClient } from "../../../database/index.js";
import getTokenDetails from "./utils/getTokenDetails.js";
import dbUtils from "../../../database/modelsUtil/index.js";
import { errorLogger } from "../../../../logger.js";

var { getWBTokens, saveWBTokenToDb } = dbUtils.tokenModelUtils;

var saveTokenService = async (
  userId,
  newToken,
  tokenPayload,
  type,
  categories,
) => {
  var session = await dbClient.startSession();

  try {
    return await session.withTransaction(async () => {
      var tokenDetails = null;
      var isEqualToken = false;

      var { tokens } = await getWBTokens(userId, session);

      var currentToken = tokens.find((item) => item.token === newToken)?.token;

      if (newToken === currentToken) {
        isEqualToken = true;
        return { isEqualToken, tokenDetails, errorText: "" };
      }

      var { addedAt } = await saveWBTokenToDb(userId, newToken, type, session);

      tokenDetails = getTokenDetails(tokenPayload);
      tokenDetails.categories = categories;

      tokenDetails.type = type;

      tokenDetails.addedAt = new Date(addedAt).toLocaleString("ru-RU", {
        timeZone: "Europe/Moscow",
      });

      return { isEqualToken, tokenDetails, errorText: "" };
    });
  } catch (err) {
    errorLogger.error({ userId, err });

    return {
      isEqualToken: false,
      tokenDetails: {},
      errorText: "Не удалось сохранить токен. Попробуйте еще раз",
    };
  } finally {
    await session?.endSession();
  }
};

export default saveTokenService;
