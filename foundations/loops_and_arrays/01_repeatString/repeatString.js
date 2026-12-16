const repeatString = function (str, repetitions) {
  if (repetitions < 0) {
    return 'ERROR';
  }

  if (repetitions === 0) {
    return '';
  }

  let result = '';
  for (i = 1; i <= repetitions; i++) {
    result += str;
  }

  return result;
};

// Do not edit below this line
module.exports = repeatString;
