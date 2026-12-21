import { reportPeriodsQueueModel } from "../../../models/index.js";

var getReportsQueue = async (userId) => {
  var reportsQueue = await reportPeriodsQueueModel.find(
    { userId },
    { _id: 0, __v: 0, userId: 0 },
    { readPreference: "secondaryPreferred" },
  );

  return { reportsQueue };
};

export default getReportsQueue;
