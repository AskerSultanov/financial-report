import { reportLoadingStateModel } from "../../../models/index.js";

var getReportLoadingState = async (userId, session, populatedFields = []) => {
  var populate = [];

  for (var field of populatedFields) {
    populate.push({ path: field, select: "-_id -__v" });
  }

  var sessionOptions = session
    ? { session }
    : { readPreference: "secondaryPreferred" };

  var reportLoadingState = await reportLoadingStateModel.findOne(
    { userId },
    { _id: 0, __v: 0 },
    { ...sessionOptions, populate },
  );

  return { reportLoadingState };
};

export default getReportLoadingState;
