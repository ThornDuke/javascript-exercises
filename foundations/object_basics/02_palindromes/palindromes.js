const palindromes = function (str) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('');
  sanitizedStr = str
    .toLowerCase()
    .split('')
    .filter((char) => chars.includes(char))
    .join('');
  let reversedStr = sanitizedStr.split('').reverse().join('');
  console.log(
    'str',
    str,
    'sanitizedStr',
    sanitizedStr,
    'reversedStr',
    reversedStr,
  );

  return sanitizedStr === reversedStr;
};

// Do not edit below this line
module.exports = palindromes;
