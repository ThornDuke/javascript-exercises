const removeFromArray = function (arr, ...rest) {
  let result = arr.filter(element => !rest.includes(element));
  return result;
};

// Do not edit below this line
module.exports = removeFromArray;
