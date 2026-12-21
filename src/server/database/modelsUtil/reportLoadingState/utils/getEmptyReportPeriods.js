import { emptyReportPeriodsModel } from "../../../models/index.js";

var getEmptyReportPeriods = async (userId, session) => {
  var sessionOptions = session
    ? { session }
    : { readPreference: "secondaryPreferred" };

  var emptyReportPeriods = await emptyReportPeriodsModel.find(
    { userId },
    {},
    { ...sessionOptions },
  );

  return { emptyReportPeriods };
};

export default getEmptyReportPeriods;
