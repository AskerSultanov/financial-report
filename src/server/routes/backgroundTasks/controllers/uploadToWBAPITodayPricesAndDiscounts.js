import { errorLogger } from "../../../../logger.js";
import { dbClient } from "../../../database/index.js";
import dbUtils from "../../../database/modelsUtil/index.js";
import parseJwt from "../../WBToken/services/utils/parseJwt.js";
import wbapi from "../../reports/services/utils/WBAPI/index.js";
import getCurrentDayMSK from "../services/getCurrentDayMSK.js";
import checkTokenExpiry from "../../WBToken/services/utils/checkTokenExpiry.js";

var statusOfReportLoadingStop = true;

var { updateReportLoadingStoppedStatus } = dbUtils.reportLoadingStateModelUtils;
var { getWBTokenByUserId, updateWBTokenLastUsedTimestamp } =
  dbUtils.tokenModelUtils;
var { getTodayPricesAndDiscountsByDayIndex, setUploadId } =
  dbUtils.weeklyPricesAndDiscountsModelUtils;

var uploadToWBAPITodayPricesAndDiscountsController = async (req, res, next) => {
  var { currentDayIndex } = getCurrentDayMSK();
  var data = await getTodayPricesAndDiscountsByDayIndex(currentDayIndex);

  for (var { userId, currentDayPricesAndDiscounts } of data) {
    var session = await dbClient.startSession();

    try {
      await session.withTransaction(async () => {
        if (currentDayPricesAndDiscounts) {
          currentDayPricesAndDiscounts = currentDayPricesAndDiscounts.map(
            ({ data }) => data,
          );

          var { token } = await getWBTokenByUserId(userId, session);

          if (!token) {
            var loadingStopReason = "isTokenMissing";
            await updateReportLoadingStoppedStatus(
              userId,
              statusOfReportLoadingStop,
              loadingStopReason,
              session,
            );
          } else {
            var tokenPayload = parseJwt(token);
            var { isExpired } = checkTokenExpiry(tokenPayload);

            if (isExpired) {
              var loadingStopReason = "tokenIsExpired";
              await dbUtils.updateReportLoadingStoppedStatus(
                userId,
                statusOfReportLoadingStop,
                loadingStopReason,
                session,
              );
            } else {
              await updateWBTokenLastUsedTimestamp(userId, session);

              var { id, alreadyExists } = await wbapi.setPricesAndDiscounts(
                userId,
                token,
                currentDayPricesAndDiscounts,
              );

              if (!alreadyExists) {
                await setUploadId(userId, id, session);
              }
            }
          }
        }
      });
    } catch (err) {
      errorLogger.error({ userId, err });
    } finally {
      if (session) {
        await session?.endSession();
      }
    }
  }

  return res.sendStatus(200);
};

export default uploadToWBAPITodayPricesAndDiscountsController;
