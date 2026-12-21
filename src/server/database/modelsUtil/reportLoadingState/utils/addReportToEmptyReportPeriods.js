import {
  reportLoadingStateModel,
  emptyReportPeriodsModel,
} from "../../../models/index.js";

var addReportToEmptyReportPeriods = async (
  userId,
  dateFrom,
  dateTo,
  session,
) => {
  var sessionOptions = session ? { session } : {};

  var savedEmptyReportPeriod = await emptyReportPeriodsModel.insertOne(
    { userId, dateFrom, dateTo },
    { ...sessionOptions },
  );

  await reportLoadingStateModel.updateOne(
    { userId },
    { $push: { emptyReportPeriods: savedEmptyReportPeriod._id } },
    { ...sessionOptions },
  );
};
export default addReportToEmptyReportPeriods;
