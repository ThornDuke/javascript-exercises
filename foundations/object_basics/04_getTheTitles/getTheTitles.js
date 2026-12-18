const getTheTitles = function (booksArr) {
  return booksArr.reduce((arr, book) => {
    arr.push(book.title);
    return arr;
  }, []);
};

// Do not edit below this line
module.exports = getTheTitles;
