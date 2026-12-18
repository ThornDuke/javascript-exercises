const palindromes = function (str) {
  const chars = 'abcdefghijklmnopqrstuvwxyz'.split('');
  sanitizedStr = str
    .split('')
    .filter((char) => chars.includes(char))
    .join('');
  let reversedStr = sanitizedStr.split('').reverse().join('');
  return sanitizedStr === reversedStr;
};

// Do not edit below this line
module.exports = palindromes;
