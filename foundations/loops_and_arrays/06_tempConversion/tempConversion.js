const roundToOneDecimal = function (num) {
  let result = parseFloat(num.toFixed(1));
  return result;
}

const convertToCelsius = function (fahrenheit) {
  // Formula C = (F - 32) × 5 / 9
  let result = (fahrenheit - 32) * 5 / 9;
  return roundToOneDecimal(result);
};

const convertToFahrenheit = function (celsius) {
  // Formula F = (C * 9 / 5) + 32
  let result = (celsius * 9 / 5) + 32
  return roundToOneDecimal(result);
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
