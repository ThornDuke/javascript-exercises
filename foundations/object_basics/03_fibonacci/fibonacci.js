const fibonacci = function (ord) {
  if (ord <= 0 || !Number.isInteger(ord)) {
    return 'OOPS';
  }

  fiboArr = [1, 1];
  for (let i = 2; i < ord; i++) {
    oldHighNum = fiboArr[fiboArr.length - 1];
    oldLowNum = fiboArr[fiboArr.length - 2];
    newFiboNum = oldHighNum + oldLowNum;
    fiboArr.push(newFiboNum);
  }
  // console.table(fiboArr);
  return fiboArr[fiboArr.length - 1];
};

// console.log(fibonacci(4));
// console.log(fibonacci(25));

// Do not edit below this line
module.exports = fibonacci;
