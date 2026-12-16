const sumAll = function (intA, intB) {
  if (!Number.isInteger(intA) || !Number.isInteger(intB) || intA < 0 || intB < 0) {
    return 'ERROR'
  }

  let min = intA <= intB ? intA : intB;
  let max = intA === min ? intB : intA;

  let result = 0;
  for (i = min; i <= max; i++) {
    result += i;
  }

  return result;
};

// Do not edit below this line
module.exports = sumAll;
