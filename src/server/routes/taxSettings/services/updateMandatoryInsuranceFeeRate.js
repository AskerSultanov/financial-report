import { errorLogger } from "../../../../logger.js";
import { dbClient } from "../../../database/index.js";
import dbUtils from "../../../database/modelsUtil/index.js";
import recalculateReportsWithNewMandatoryInsuranceRate from "./utils/recalculateReportsWithNewMandatoryInsuranceRate.js";

var { updateSkus } = dbUtils.skuModelUtils;
var { getReports } = dbUtils.basicReportsDataModelUtils;
var { getTaxSettingByYear, updateTaxSettings } = dbUtils.taxSettingModelUtils;

var updateMandatoryInsuranceFeeRateService = async (
  userId,
  year,
  newMandatoryInsuranceFeeRate,
  reportsNeedRecalculation,
) => {
  var session = await dbClient.startSession();

  try {
    return await session.withTransaction(async () => {
      var taxSetting = await getTaxSettingByYear(userId, year, session);

      if (
        taxSetting.mandatoryInsuranceFeeRate === newMandatoryInsuranceFeeRate
      ) {
        return { mandatoryInsuranceFeeRateIsEqual: true, errorText: "" };
      }

      // var { reports } = await getReports(userId, session);

      var updatedTaxSettings = [];

      // if (!reportsNeedRecalculation) {
      updatedTaxSettings.push({
        year,
        data: { mandatoryInsuranceFeeRate: newMandatoryInsuranceFeeRate },
      });

      await updateTaxSettings(userId, updatedTaxSettings, session);

      return { mandatoryInsuranceFeeRateIsEqual: false, errorText: "" };
      // }

      // if (reports.length) {
      //   var { mandatoryInsuranceFee } = taxSetting;
      //   var {
      //     updatedSkus,
      //     finalProfit,
      //     paidInsuranceFee,
      //     mandatoryInsuranceFeeIsPaid,
      //   } = recalculateReportsWithNewMandatoryInsuranceRate(
      //     year,
      //     reports,
      //     mandatoryInsuranceFee,
      //     newMandatoryInsuranceFeeRate,
      //   );

      //   await updateSkus(userId, updatedSkus, session);

      //   updatedTaxSettings.push({
      //     year,
      //     data: {
      //       finalProfit,
      //       paidInsuranceFee,
      //       mandatoryInsuranceFeeIsPaid,
      //       mandatoryInsuranceFeeRate: newMandatoryInsuranceFeeRate,
      //     },
      //   });

      //   await updateTaxSettings(userId, updatedTaxSettings, session);
      //   return { mandatoryInsuranceFeeRateIsEqual: false, errorText: "" };
      // } else {
      //   updatedTaxSettings.push({
      //     year,
      //     data: { mandatoryInsuranceFeeRate: newMandatoryInsuranceFeeRate },
      //   });

      //   await updateTaxSettings(userId, updatedTaxSettings, session);
      //   return { mandatoryInsuranceFeeRateIsEqual: false, errorText: "" };
      // }
    });
  } catch (err) {
    errorLogger.error({ userId, err });
    return {
      mandatoryInsuranceFeeRateIsEqual: false,
      errorText:
        "Не удалось установить процент для обязательных страховых взносов. Попробуйте еще раз.",
    };
  } finally {
    await session?.endSession();
  }
};

export default updateMandatoryInsuranceFeeRateService;
