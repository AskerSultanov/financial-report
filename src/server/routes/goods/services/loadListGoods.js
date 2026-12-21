import { errorLogger } from "../../../../logger.js";
import listGoodsLoader from "./utils/listGoodsLoader.js";
import removeDublicates from "./utils/removeDublicates.js";
import dbUtils from "../../../database/modelsUtil/index.js";

var skuNamesStub = [];
var selectedFields = { id: 1, skuName: 1 };

var { saveListGoodsToDb, getListGoodsFromDb } = dbUtils.goodsModelUtils;

var loadListGoodsService = async (data, session) => {
  var { userId, wbtoken } = data;

  try {
    var { listGoods } = await getListGoodsFromDb(
      userId,
      skuNamesStub,
      selectedFields,
      session,
    );

    var { listGoodsFromWBAPI } = await listGoodsLoader(userId, wbtoken);

    var { dedublicatedListGoods } = removeDublicates(
      listGoods,
      listGoodsFromWBAPI,
    );

    await saveListGoodsToDb(userId, dedublicatedListGoods, session);

    await session.commitTransaction();

    return { listGoods: dedublicatedListGoods, errorText: "" };
  } catch (err) {
    errorLogger.error({ userId, err });
    await session.abortTransaction();

    return { listGoods: [], errorText: err.message };
  } finally {
    await session?.endSession();
  }
};

export default loadListGoodsService;
