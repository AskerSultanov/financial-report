import { dbClient } from "../../../index.js";
import * as models from "../../../models/index.js";
import { errorLogger } from "../../../../../logger.js";

var deleteUserFromDb = async (userId) => {
  var session = await dbClient.startSession();

  try {
    await session.withTransaction(async () => {
      await models.skuModel.deleteMany({ userId }, { session });

      await models.userModel.deleteOne({ userId }, { session });

      await models.tokenModel.deleteOne({ userId }, { session });

      await models.goodsModel.deleteOne({ userId }, { session });

      await models.taxSettingModel.deleteMany({ userId }, { session });

      await models.basicReportDataModel.deleteMany({ userId }, { session });

      await models.reportLoadingStateModel.deleteOne({ userId }, { session });

      await models.weeklyPricesAndDiscountsModel.deleteOne(
        { userId },
        { session },
      );
    });
  } catch (err) {
    errorLogger.error({ userId, err });
  } finally {
    await session?.endSession();
  }
};
export default deleteUserFromDb;
