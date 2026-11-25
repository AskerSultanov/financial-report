import { Schema } from "mongoose";

var lastLoadedReportSchema = new Schema(
  {
    year: { type: Number, required: true },
    month: { type: String, required: true },
    dateTo: { type: String, required: true },
    dateFrom: { type: String, required: true },
    reportId: { type: Number, required: true },
  },
  { _id: false },
);

var queueItemSchema = new Schema(
  {
    dateFrom: { type: String, required: true },
    dateTo: { type: String, required: true },
    failedCount: { type: Number, required: true, default: 0, min: 0, max: 3 },
  },
  { _id: false },
);

var emptyReportPeriodItemSchema = new Schema(
  {
    dateTo: { type: String, required: true },
    dateFrom: { type: String, required: true },
  },
  { _id: false },
);

var reportLoadingStateSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    queueLength: { type: Number, default: 0, min: 0 },
    queueCapacity: { type: Number, default: 0, min: 0 },
    reportsQueue: { type: [queueItemSchema], required: false },
    abandonedReports: { type: [queueItemSchema], required: false },
    loadingInProgress: { type: Boolean, default: false },
    lastReportRequestTimestamp: { type: Number, default: 0 },
    freshReportPeriodIndex: { type: Number, required: false },
    lastLoadedReport: { type: lastLoadedReportSchema, required: false },
    isReportLoadingIsStopped: { type: Boolean, required: true, default: false },
    loadingStopReason: { type: String, default: "", required: false },
    emptyReportPeriods: {
      type: [emptyReportPeriodItemSchema],
      required: false,
    },
  },
  { autoIndex: false },
);

reportLoadingStateSchema.index({ userId: 1 }, { unique: true });

export default reportLoadingStateSchema;

// import { Schema } from "mongoose";

// var reportLoadingStateSchema = new Schema(
//   {
//     userId: { type: String, required: true },
//     queueLength: { type: Number, default: 0, min: 0 },
//     queueCapacity: { type: Number, default: 0, min: 0 },
//     loadingInProgress: { type: Boolean, default: false },
//     lastReportRequestTimestamp: { type: Number, default: 0 },
//     freshReportPeriodIndex: { type: Number, required: false },
//     loadingStopReason: { type: String, default: "", required: false },
//     isReportLoadingIsStopped: { type: Boolean, required: true, default: false },

//     lastLoadedReport: {
//       required: false,
//       ref: "Last_loaded_reports",
//       type: Schema.Types.ObjectId,
//     },
    
//     reportsQueue: [
//       {
//         required: false,
//         ref: "Report_periods_queue",
//         type: Schema.Types.ObjectId,
//       },
//     ],

//     abandonedReports: [
//       {
//         required: false,
//         ref: "Abandoned_report_periods",
//         type: Schema.Types.ObjectId,
//       },
//     ],

//     emptyReportPeriods: [
//       {
//         required: false,
//         ref: "Empty_report_periods",
//         type: Schema.Types.ObjectId,
//       },
//     ],
//   },
//   { autoIndex: false },
// );

// reportLoadingStateSchema.index({ userId: 1 }, { unique: true });

// export default reportLoadingStateSchema;

