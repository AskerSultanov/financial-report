var expectedDashIndexes = [4, 7];
var expectedNumIndexes = [0, 1, 2, 3, 5, 6, 8, 9];
var dateFrom = "2025-04-14";

var checkReportDateString = (date) => {
  for (var dashIndex of expectedDashIndexes) {
    var isDashChar = dateFrom[dashIndex] === "-";

    console.log({ isDashChar });

    if (!isDashChar) {
      return { dateIsInvalid: true };
    }
  }

  for (var numIndex of expectedNumIndexes) {
    var char = date[numIndex];
    var isNumChar = Number.isFinite(+char);

    console.log({ isNumChar });
  }
};

console.log(checkReportDateString(dateFrom));
export default checkReportDateString;
