import { abandonedReportPeriodsModel } from "../../../models/index.js";

var getAbandonedReports = async (userId) => {
  var abandonedReports = await abandonedReportPeriodsModel.find(
    { userId },
    { _id: 0, __v: 0, userId: 0 },
    { readPreference: "secondaryPreferred" },
  );

  return { abandonedReports };
};

export default getAbandonedReports;
