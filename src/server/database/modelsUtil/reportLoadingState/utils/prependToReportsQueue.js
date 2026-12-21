import {
  reportLoadingStateModel,
  reportPeriodsQueueModel,
} from "../../../models/index.js";

var prependToReportsQueue = async (userId, dateFrom, dateTo, session) => {
  var { _id } = await reportPeriodsQueueModel.insertOne(
    {
      userId,
      dateFrom,
      dateTo,
    },
    { session },
  );

  var result = await reportLoadingStateModel.updateOne(
    { userId },
    {
      $push: { reportsQueue: _id },
      $inc: { queueCapacity: 1 },
    },
    {
      session,
    },
  );
  return result;
};

export default prependToReportsQueue;
