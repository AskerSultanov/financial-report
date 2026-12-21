var maxStrLength = 10;

export default function replaceCharToNumberAndDash() {
  var splitedStr = this.value.split("");

  var filteredStr = splitedStr.filter(
    (char) => Number.isFinite(+char) || char === "-",
  );

  this.value = filteredStr.join("");

  if (this.value.length > maxStrLength) {
    this.value = this.value.slice(0, maxStrLength);
  }
}
